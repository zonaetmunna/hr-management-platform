import { HttpError } from "@/lib/http-error"
import { prisma } from "@/lib/prisma"
import { ROLES } from "@/lib/roles"
import type { Tenant } from "@/lib/tenant"
import { randomBytes } from "crypto"
import * as z from "zod"

const INVITE_TTL_DAYS = 7

export const createInviteSchema = z.object({
  email: z
    .string()
    .email()
    .transform((email) => email.toLowerCase()),
  role: z.enum(ROLES),
})

export type CreateInviteInput = z.infer<typeof createInviteSchema>

export function invitePath(token: string) {
  return `/invite/${token}`
}

export async function createInvite(tenant: Tenant, input: CreateInviteInput) {
  if (input.role === "OWNER" && tenant.role !== "OWNER") {
    throw new HttpError(403, "only owners can invite owners")
  }

  const alreadyMember = await tenant.db.user.findFirst({ where: { email: input.email } })
  if (alreadyMember) throw new HttpError(409, "this person is already a member")

  const invite = await tenant.db.invite.create({
    data: {
      organizationId: tenant.organization.id,
      email: input.email,
      role: input.role,
      token: randomBytes(32).toString("base64url"),
      invitedById: tenant.userId,
      expiresAt: new Date(Date.now() + INVITE_TTL_DAYS * 24 * 60 * 60 * 1000),
    },
  })
  return { ...invite, path: invitePath(invite.token) }
}

export async function listPendingInvites(tenant: Tenant) {
  const invites = await tenant.db.invite.findMany({
    where: { acceptedAt: null, expiresAt: { gt: new Date() } },
    orderBy: { createdAt: "desc" },
  })
  return invites.map((invite) => ({ ...invite, path: invitePath(invite.token) }))
}

// Invites are looked up by token before we know the org, so this uses the base client.
export async function findOpenInvite(token: string) {
  const invite = await prisma.invite.findUnique({
    where: { token },
    include: { organization: { select: { name: true, slug: true } } },
  })
  if (!invite || invite.acceptedAt || invite.expiresAt < new Date()) return null
  return invite
}

export async function acceptInvite(token: string, userId: string) {
  const invite = await findOpenInvite(token)
  if (!invite) throw new HttpError(404, "this invite is invalid or has expired")

  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } })
  if (user.email.toLowerCase() !== invite.email) {
    throw new HttpError(403, `this invite was sent to ${invite.email}`)
  }

  await prisma.$transaction(async (tx) => {
    // Guards against the same link being used twice at the same moment.
    const { count } = await tx.invite.updateMany({
      where: { id: invite.id, acceptedAt: null },
      data: { acceptedAt: new Date() },
    })
    if (count === 0) throw new HttpError(409, "this invite was already used")

    await tx.membership.upsert({
      where: { organizationId_userId: { organizationId: invite.organizationId, userId } },
      create: { organizationId: invite.organizationId, userId, role: invite.role },
      update: {},
    })
  })
  return invite.organization
}

import { HttpError } from "@/lib/http-error"
import { prisma } from "@/lib/prisma"
import type { Tenant } from "@/lib/tenant"
import type { CreateMemberInput, UpdateMemberInput } from "@/server/members/member-schema"
import { hash } from "bcryptjs"

const memberSelect = {
  id: true,
  role: true,
  user: { select: { id: true, name: true, email: true, departmentId: true } },
} as const

type MemberRow = {
  role: string
  user: { id: string; name: string | null; email: string; departmentId: string | null }
}

// The users table in the UI shows one row per person with their role in this org.
function toMemberView(row: MemberRow) {
  return { ...row.user, role: row.role }
}

export async function listMembers(tenant: Tenant) {
  const rows = await prisma.membership.findMany({
    where: { organizationId: tenant.organization.id },
    select: memberSelect,
    orderBy: { createdAt: "asc" },
  })
  return rows.map(toMemberView)
}

async function findMembership(tenant: Tenant, userId: string) {
  const membership = await prisma.membership.findUnique({
    where: { organizationId_userId: { organizationId: tenant.organization.id, userId } },
    select: memberSelect,
  })
  if (!membership) throw new HttpError(404, "user not found")
  return membership
}

export async function getMember(tenant: Tenant, userId: string) {
  return toMemberView(await findMembership(tenant, userId))
}

// Creates a login for someone who has no account yet. People who already have
// an account elsewhere should be invited instead, so we don't touch their password.
export async function createMember(tenant: Tenant, input: CreateMemberInput) {
  const existing = await prisma.user.findUnique({ where: { email: input.email } })
  if (existing) throw new HttpError(409, "this email already has an account, send an invite instead")

  const membership = await prisma.membership.create({
    data: {
      role: input.role,
      organization: { connect: { id: tenant.organization.id } },
      user: {
        create: {
          name: input.name,
          email: input.email,
          password: await hash(input.password, 10),
          position: input.position,
          departmentId: input.departmentId || null,
        },
      },
    },
    select: memberSelect,
  })
  return toMemberView(membership)
}

export async function updateMember(tenant: Tenant, userId: string, input: UpdateMemberInput) {
  const membership = await findMembership(tenant, userId)

  if (input.email && input.email !== membership.user.email) {
    const taken = await prisma.user.findUnique({ where: { email: input.email } })
    if (taken) throw new HttpError(409, "email is already in use")
  }

  await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: {
        name: input.name,
        email: input.email,
        position: input.position,
        departmentId: input.departmentId,
        ...(input.password && { password: await hash(input.password, 10) }),
      },
    }),
    prisma.membership.update({
      where: { id: membership.id },
      data: { role: input.role },
    }),
  ])
  return getMember(tenant, userId)
}

// Removing someone from an org keeps their account and their other memberships.
export async function removeMember(tenant: Tenant, userId: string) {
  if (userId === tenant.userId) throw new HttpError(400, "you can't remove yourself")
  const membership = await findMembership(tenant, userId)
  await prisma.membership.delete({ where: { id: membership.id } })
}

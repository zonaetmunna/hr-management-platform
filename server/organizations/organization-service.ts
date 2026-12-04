import { HttpError } from "@/lib/http-error"
import { prisma } from "@/lib/prisma"
import * as z from "zod"

// Top-level routes that would clash with /<slug>.
const RESERVED_SLUGS = new Set(["api", "login", "signup", "onboarding", "invite", "invites", "organizations"])

export const createOrganizationSchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "use lowercase letters, numbers and dashes")
    .min(3)
    .max(40)
    .refine((slug) => !RESERVED_SLUGS.has(slug), "this name is reserved"),
})

export type CreateOrganizationInput = z.infer<typeof createOrganizationSchema>

export async function createOrganization(userId: string, input: CreateOrganizationInput) {
  const taken = await prisma.organization.findUnique({ where: { slug: input.slug } })
  if (taken) throw new HttpError(409, "that URL is already taken")

  return prisma.organization.create({
    data: {
      name: input.name,
      slug: input.slug,
      memberships: { create: { userId, role: "OWNER" } },
    },
  })
}

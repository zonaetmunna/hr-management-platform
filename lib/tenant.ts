import { authOptions } from "@/lib/auth"
import { tenantDb } from "@/lib/db"
import { HttpError } from "@/lib/http-error"
import { ORG_HEADER } from "@/lib/org-header"
import { prisma } from "@/lib/prisma"
import type { Role } from "@/lib/roles"
import { getServerSession } from "next-auth"
import { headers } from "next/headers"
import { cache } from "react"

// Resolves the org from the URL slug and checks the signed-in user's membership
// in the database. Cached per request, so layouts and routes can call it freely.
export const getTenant = cache(async () => {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) throw new HttpError(401, "not signed in")

  const slug = (await headers()).get(ORG_HEADER)
  if (!slug) throw new HttpError(404, "organization not found")

  const membership = await prisma.membership.findFirst({
    where: { userId: session.user.id, organization: { slug } },
    include: { organization: true },
  })
  if (!membership) throw new HttpError(403, "not a member of this organization")

  return {
    organization: membership.organization,
    role: membership.role as Role,
    userId: session.user.id,
    userName: session.user.name,
    db: tenantDb(membership.organizationId),
  }
})

export type Tenant = Awaited<ReturnType<typeof getTenant>>

export async function requireRole(...roles: Role[]) {
  const tenant = await getTenant()
  if (!roles.includes(tenant.role)) {
    throw new HttpError(403, "you don't have access to this")
  }
  return tenant
}

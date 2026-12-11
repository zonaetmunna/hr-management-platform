import { tenantDb } from "@/lib/db"
import { prisma } from "@/lib/prisma"
import type { Role } from "@/lib/roles"
import type { Tenant } from "@/lib/tenant"
import type { Organization } from "@prisma/client"

const TABLES = [
  "LeaveStatusChange",
  "Leave",
  "Payslip",
  "Announcement",
  "Department",
  "Invite",
  "Membership",
  "User",
  "Organization",
]

// TRUNCATE is not subject to RLS, and hr_app owns the tables, so this clears every org.
export async function resetDatabase() {
  const list = TABLES.map((table) => `"${table}"`).join(", ")
  await prisma.$executeRawUnsafe(`TRUNCATE ${list} RESTART IDENTITY CASCADE`)
}

export interface TestOrg {
  organization: Organization
  users: Record<Role, string>
}

const ROLE_KEYS: Role[] = ["OWNER", "HR_ADMIN", "MANAGER", "EMPLOYEE"]

export async function createOrg(slug: string): Promise<TestOrg> {
  const organization = await prisma.organization.create({ data: { slug, name: `Org ${slug}` } })
  const users = {} as Record<Role, string>

  for (const role of ROLE_KEYS) {
    const user = await prisma.user.create({
      data: {
        email: `${role.toLowerCase()}@${slug}.test`,
        name: `${role} of ${slug}`,
        password: "not-used-in-tests",
        memberships: { create: { organizationId: organization.id, role } },
      },
    })
    users[role] = user.id
  }
  return { organization, users }
}

// Builds what getTenant() would return for this user, without a request.
export function tenantFor(org: TestOrg, role: Role, userId = org.users[role]): Tenant {
  return {
    organization: org.organization,
    role,
    userId,
    userName: role,
    db: tenantDb(org.organization.id),
  }
}

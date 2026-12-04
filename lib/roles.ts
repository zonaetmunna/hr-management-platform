// Kept free of @prisma/client imports so middleware (edge runtime) can use it.
export const ROLES = ["OWNER", "HR_ADMIN", "MANAGER", "EMPLOYEE"] as const

export type Role = (typeof ROLES)[number]

export type Section = "admin" | "hr" | "team-lead" | "employee"

// Which roles may open each dashboard section under /[org]/<section>.
export const SECTION_ROLES: Record<Section, Role[]> = {
  admin: ["OWNER"],
  hr: ["OWNER", "HR_ADMIN"],
  "team-lead": ["OWNER", "MANAGER"],
  employee: ["OWNER", "HR_ADMIN", "MANAGER", "EMPLOYEE"],
}

const HOME_SECTION: Record<Role, Section> = {
  OWNER: "admin",
  HR_ADMIN: "hr",
  MANAGER: "team-lead",
  EMPLOYEE: "employee",
}

export const ROLE_LABELS: Record<Role, string> = {
  OWNER: "Owner",
  HR_ADMIN: "HR Admin",
  MANAGER: "Manager",
  EMPLOYEE: "Employee",
}

export function homePath(orgSlug: string, role: Role) {
  return `/${orgSlug}/${HOME_SECTION[role]}/dashboard`
}

export function sectionFromPath(segment: string | undefined): Section | null {
  return segment && segment in SECTION_ROLES ? (segment as Section) : null
}

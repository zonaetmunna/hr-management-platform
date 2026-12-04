import { getInitials } from "@/lib/format"
import { HttpError } from "@/lib/http-error"
import type { Tenant } from "@/lib/tenant"
import { DEFAULT_CHECKLIST_ITEMS } from "@/server/onboarding/onboarding-mock"
import type { OnboardingInput } from "@/server/onboarding/onboarding-schema"

// Checks the department and email, then returns the record that would be
// created. Nothing is stored until there is an onboarding table.
export async function startOnboarding({ db }: Tenant, input: OnboardingInput) {
  const { name, email, position, departmentId, startDate, checklistItems } = input

  const department = await db.department.findUnique({ where: { id: departmentId } })
  if (!department) throw new HttpError(404, "Department not found")

  const existingUser = await db.user.findUnique({ where: { email } })
  if (existingUser) throw new HttpError(409, "User with this email already exists")

  return {
    id: Date.now(),
    name,
    email,
    position,
    departmentId,
    department: department.name,
    startDate,
    avatar: "/placeholder.svg",
    initials: getInitials(name),
    status: "Not Started",
    progress: 0,
    stage: "Pending",
    checklistItems: checklistItems || DEFAULT_CHECKLIST_ITEMS,
  }
}

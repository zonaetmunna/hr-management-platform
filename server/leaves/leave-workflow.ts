import { HttpError } from "@/lib/http-error"
import type { Role } from "@/lib/roles"
import type { LeaveStatus } from "@prisma/client"
import type { LeaveDecision } from "@/server/leaves/leave-schema"

// PENDING -> (manager) -> MANAGER_APPROVED -> (HR) -> APPROVED.
// Either step can reject. Owners can act at both steps.
const APPROVERS: Partial<Record<LeaveStatus, Role[]>> = {
  PENDING: ["OWNER", "MANAGER"],
  MANAGER_APPROVED: ["OWNER", "HR_ADMIN"],
}

const AFTER_APPROVAL: Partial<Record<LeaveStatus, LeaveStatus>> = {
  PENDING: "MANAGER_APPROVED",
  MANAGER_APPROVED: "APPROVED",
}

// Statuses each role works through in the approval queue.
export const QUEUE_STATUS: Partial<Record<Role, LeaveStatus[]>> = {
  OWNER: ["PENDING", "MANAGER_APPROVED"],
  MANAGER: ["PENDING"],
  HR_ADMIN: ["MANAGER_APPROVED"],
}

export function nextLeaveStatus(current: LeaveStatus, decision: LeaveDecision, role: Role): LeaveStatus {
  const approvers = APPROVERS[current]
  if (!approvers) throw new HttpError(409, "this request is already closed")
  if (!approvers.includes(role)) throw new HttpError(403, "this request is waiting on a different approver")

  return decision === "reject" ? "REJECTED" : AFTER_APPROVAL[current]!
}

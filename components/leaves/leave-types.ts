export type LeaveStatus = "PENDING" | "MANAGER_APPROVED" | "APPROVED" | "REJECTED"

export interface QueuedLeave {
  id: string
  type: string
  startDate: string
  endDate: string
  reason: string
  status: LeaveStatus
  user: { id: string; name: string | null; email: string; position: string | null }
}

export interface LeaveStatusChange {
  id: string
  fromStatus: LeaveStatus | null
  toStatus: LeaveStatus
  note: string | null
  createdAt: string
  changedBy: { name: string | null }
}

export const LEAVE_STATUS_LABELS: Record<LeaveStatus, string> = {
  PENDING: "Waiting for manager",
  MANAGER_APPROVED: "Waiting for HR",
  APPROVED: "Approved",
  REJECTED: "Rejected",
}

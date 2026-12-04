import { withTenantTransaction } from "@/lib/db"
import { HttpError } from "@/lib/http-error"
import type { Tenant } from "@/lib/tenant"
import type { LeaveDecision, LeaveRequestInput } from "@/server/leaves/leave-schema"
import { nextLeaveStatus, QUEUE_STATUS } from "@/server/leaves/leave-workflow"

export function requestLeave(tenant: Tenant, input: LeaveRequestInput) {
  const organizationId = tenant.organization.id

  return withTenantTransaction(organizationId, async (tx) => {
    const leave = await tx.leave.create({
      data: { ...input, organizationId, userId: tenant.userId },
    })
    await tx.leaveStatusChange.create({
      data: { organizationId, leaveId: leave.id, toStatus: "PENDING", changedById: tenant.userId },
    })
    return leave
  })
}

export function decideLeave(tenant: Tenant, leaveId: string, decision: LeaveDecision, note?: string) {
  const organizationId = tenant.organization.id

  return withTenantTransaction(organizationId, async (tx) => {
    const leave = await tx.leave.findFirst({ where: { id: leaveId, organizationId } })
    if (!leave) throw new HttpError(404, "leave request not found")
    if (leave.userId === tenant.userId) throw new HttpError(403, "you can't decide on your own leave")

    const toStatus = nextLeaveStatus(leave.status, decision, tenant.role)

    // Only move the row if nobody else decided in the meantime.
    const { count } = await tx.leave.updateMany({
      where: { id: leave.id, status: leave.status },
      data: { status: toStatus },
    })
    if (count === 0) throw new HttpError(409, "this request was just updated, reload and try again")

    await tx.leaveStatusChange.create({
      data: {
        organizationId,
        leaveId: leave.id,
        fromStatus: leave.status,
        toStatus,
        changedById: tenant.userId,
        note,
      },
    })
    return { ...leave, status: toStatus }
  })
}

export function listApprovalQueue(tenant: Tenant) {
  return tenant.db.leave.findMany({
    where: { status: { in: QUEUE_STATUS[tenant.role] ?? [] }, userId: { not: tenant.userId } },
    include: { user: { select: { id: true, name: true, email: true, position: true } } },
    orderBy: { startDate: "asc" },
  })
}

export function getLeaveHistory(tenant: Tenant, leaveId: string) {
  // Employees only see the trail of their own requests.
  const ownOnly = tenant.role === "EMPLOYEE" ? { leave: { userId: tenant.userId } } : {}

  return tenant.db.leaveStatusChange.findMany({
    where: { leaveId, ...ownOnly },
    include: { changedBy: { select: { name: true } } },
    orderBy: { createdAt: "asc" },
  })
}

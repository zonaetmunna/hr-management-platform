import { StatusBadge, type StatusTone } from "@/components/shared/status-badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { differenceInCalendarDays, format } from "date-fns"
import { AlertCircle, Check, X, type LucideIcon } from "lucide-react"

import type { Leave } from "@/components/dashboard/employee/employee-leaves/types"

const STATUS_BADGES: Record<string, { tone: StatusTone; label: string; icon: LucideIcon }> = {
  approved: { tone: "success", label: "Approved", icon: Check },
  rejected: { tone: "danger", label: "Rejected", icon: X },
  manager_approved: { tone: "info", label: "Awaiting HR", icon: AlertCircle },
  pending: { tone: "warning", label: "Pending", icon: AlertCircle },
}

function LeaveStatusBadge({ status }: { status: string }) {
  const { tone, label, icon } = STATUS_BADGES[status.toLowerCase()] ?? STATUS_BADGES.pending
  return (
    <StatusBadge tone={tone} icon={icon}>
      {" "}
      {label}
    </StatusBadge>
  )
}

export function LeaveHistoryCard({ leaves }: { leaves: Leave[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Leave History</CardTitle>
        <CardDescription>View your leave request history and status</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {leaves.length === 0 ? (
            <p className="text-center text-muted-foreground py-6">
              No leave requests found. Use the &quot;Request Leave&quot; button to submit a new request.
            </p>
          ) : (
            leaves.map((leave) => (
              <div
                key={leave.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-4"
              >
                <div className="space-y-1">
                  <div className="font-medium">{leave.type}</div>
                  <div className="text-sm text-muted-foreground">
                    {format(leave.startDate, "PPP")} - {format(leave.endDate, "PPP")}
                    <span className="ml-2">
                      ({differenceInCalendarDays(leave.endDate, leave.startDate) + 1} days)
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">Reason: {leave.reason}</div>
                </div>
                <div className="flex items-center mt-2 sm:mt-0">
                  <div className="text-sm text-muted-foreground mr-4">
                    Requested on {format(leave.createdAt, "PPP")}
                  </div>
                  <LeaveStatusBadge status={leave.status} />
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}

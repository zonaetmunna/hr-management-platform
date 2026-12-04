import { StatusBadge, type StatusTone } from "@/components/shared/status-badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, CheckCircle, XCircle, type LucideIcon } from "lucide-react"
import { CardLinkFooter } from "@/components/dashboard/hr/hr-dashboard/card-link-footer"
import type { HrDashboardData } from "@/components/dashboard/hr/hr-dashboard/types"

interface LeaveStatusRow {
  label: string
  icon: LucideIcon
  tone: StatusTone
  circleClassName: string
  iconClassName: string
  count: number
  percentage: number
}

interface LeaveStatusCardProps {
  leaveStats: HrDashboardData["leaveStats"]
  slug: string
}

export function LeaveStatusCard({ leaveStats, slug }: LeaveStatusCardProps) {
  const rows: LeaveStatusRow[] = [
    {
      label: "Approved",
      icon: CheckCircle,
      tone: "success",
      circleClassName: "bg-green-100 dark:bg-green-900/20",
      iconClassName: "text-green-600",
      count: leaveStats.approved,
      percentage: leaveStats.approvedPercentage,
    },
    {
      label: "Pending",
      icon: AlertCircle,
      tone: "warning",
      circleClassName: "bg-yellow-100 dark:bg-yellow-900/20",
      iconClassName: "text-yellow-600",
      count: leaveStats.pending,
      percentage: leaveStats.pendingPercentage,
    },
    {
      label: "Rejected",
      icon: XCircle,
      tone: "danger",
      circleClassName: "bg-red-100 dark:bg-red-900/20",
      iconClassName: "text-red-600",
      count: leaveStats.rejected,
      percentage: leaveStats.rejectedPercentage,
    },
  ]

  return (
    <Card className="md:col-span-3">
      <CardHeader>
        <CardTitle>Leave Requests Status</CardTitle>
        <CardDescription>Current month</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {rows.map(({ label, icon: Icon, tone, circleClassName, iconClassName, count, percentage }) => (
            <div key={label} className="flex items-center gap-4">
              <div className={`flex h-9 w-9 items-center justify-center rounded-full ${circleClassName}`}>
                <Icon className={`h-5 w-5 ${iconClassName}`} />
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">{label}</p>
                <p className="text-xs text-muted-foreground">{count} requests</p>
              </div>
              <div>
                <StatusBadge tone={tone}>{percentage}%</StatusBadge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
      <CardLinkFooter href={`/${slug}/hr/leaves`} label="View All Leaves" />
    </Card>
  )
}

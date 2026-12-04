import { StatCard } from "@/components/shared/stat-card"
import { Progress } from "@/components/ui/progress"
import { Calendar, Clock, UserPlus, Users } from "lucide-react"
import type { HrDashboardData } from "@/components/dashboard/hr/hr-dashboard/types"

export function HrStatCards({ stats }: { stats: HrDashboardData["stats"] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total Employees"
        icon={Users}
        value={stats.totalEmployees}
        description={stats.newEmployees > 0 ? `+${stats.newEmployees} this month` : "No change this month"}
      />
      <StatCard
        title="Pending Leaves"
        icon={Calendar}
        value={stats.pendingLeaveRequests}
        description="Require your approval"
      />
      <StatCard title="Attendance Rate" icon={Clock} value={`${stats.attendanceRate}%`}>
        <Progress value={stats.attendanceRate} className="h-2 mt-2" />
      </StatCard>
      <StatCard
        title="Onboarding Status"
        icon={UserPlus}
        value={stats.onboardingInProgress}
        description="Employees in onboarding"
      />
    </div>
  )
}

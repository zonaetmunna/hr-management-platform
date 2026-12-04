import { StatCard } from "@/components/shared/stat-card"
import { Progress } from "@/components/ui/progress"
import { Calendar, CheckCircle, Clock } from "lucide-react"

import type { MonthSummary } from "@/components/dashboard/employee/employee-attendance/types"

export function AttendanceSummaryCards({ currentMonth }: { currentMonth: MonthSummary }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Attendance Rate"
        icon={CheckCircle}
        iconClassName="text-green-500"
        value={`${currentMonth.attendancePercentage}%`}
        description="This month"
      >
        <Progress value={currentMonth.attendancePercentage} className="h-2 mt-2" />
      </StatCard>
      <StatCard
        title="Present Days"
        icon={Calendar}
        value={`${currentMonth.present} / ${currentMonth.workingDays}`}
        description="Working days this month"
      />
      <StatCard
        title="Late Days"
        icon={Clock}
        iconClassName="text-amber-500"
        value={currentMonth.late}
        description="This month"
      />
      <StatCard
        title="Avg. Work Hours"
        icon={Clock}
        value={currentMonth.averageWorkHours}
        description="Per working day"
      />
    </div>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useTeamAttendance } from "@/hooks/use-team-attendance"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { AttendanceTable } from "@/components/dashboard/team-lead/team-attendance/attendance-table"
import { AttendanceToolbar } from "@/components/dashboard/team-lead/team-attendance/attendance-toolbar"
import { AttendanceTrends } from "@/components/dashboard/team-lead/team-attendance/attendance-trends"
import { MemberAttendanceRates } from "@/components/dashboard/team-lead/team-attendance/member-attendance-rates"
import { attendanceStats } from "@/components/dashboard/team-lead/team-attendance/mock-data"
import { TrendStatCard } from "@/components/dashboard/team-lead/trend-stat-card"

export function TeamAttendance() {
  const { date, setDate, attendanceStatus, setAttendanceStatus, filteredAttendance } = useTeamAttendance()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Team Attendance</h2>
          <p className="text-muted-foreground">Monitor and manage your team&apos;s attendance.</p>
        </div>
        <div className="flex items-center gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-[240px] justify-start text-left font-normal">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
            </PopoverContent>
          </Popover>
          <Button>Generate Report</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {attendanceStats.map((stat) => (
          <TrendStatCard key={stat.title} {...stat} />
        ))}
      </div>

      <AttendanceToolbar attendanceStatus={attendanceStatus} onStatusChange={setAttendanceStatus} />
      <AttendanceTable records={filteredAttendance} />
      <AttendanceTrends />
      <MemberAttendanceRates />
    </div>
  )
}

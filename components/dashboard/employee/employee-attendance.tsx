"use client"

import { useEmployeeAttendance } from "@/hooks/use-employee-attendance"

import { AttendanceRecordsCard } from "@/components/dashboard/employee/employee-attendance/attendance-records-card"
import { AttendanceSummaryCards } from "@/components/dashboard/employee/employee-attendance/attendance-summary-cards"
import { TodayAttendanceCard } from "@/components/dashboard/employee/employee-attendance/today-attendance-card"

export function EmployeeAttendance() {
  const attendance = useEmployeeAttendance()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">My Attendance</h2>
        <p className="text-muted-foreground">View and manage your attendance records.</p>
      </div>

      <TodayAttendanceCard
        todayRecord={attendance.todayRecord}
        onCheckIn={attendance.handleCheckIn}
        onCheckOut={attendance.handleCheckOut}
      />

      <AttendanceSummaryCards currentMonth={attendance.summary.currentMonth} />

      <AttendanceRecordsCard
        month={attendance.month}
        records={attendance.attendanceData}
        isLoading={attendance.isLoading}
        onPreviousMonth={attendance.goToPreviousMonth}
        onNextMonth={attendance.goToNextMonth}
      />
    </div>
  )
}

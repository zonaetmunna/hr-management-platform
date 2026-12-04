export interface AttendanceRecord {
  id: number
  date: string
  checkIn: string
  checkOut: string
  status: string
  workHours: string
}

export interface MonthSummary {
  present: number
  late: number
  absent: number
  workingDays: number
  attendancePercentage: number
  averageWorkHours: string
}

export interface AttendanceSummary {
  currentMonth: MonthSummary
  previousMonth: MonthSummary
}

export interface AttendanceRecord {
  id: string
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

// Attendance row as the API returns it (dates are ISO strings).
export interface ApiAttendance {
  id: string
  date: string
  checkIn: string | null
  checkOut: string | null
  status: string
}

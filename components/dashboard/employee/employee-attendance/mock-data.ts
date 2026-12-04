import type { AttendanceRecord, AttendanceSummary } from "@/components/dashboard/employee/employee-attendance/types"

export const mockAttendanceData: AttendanceRecord[] = [
  { id: 1, date: "2023-04-10", checkIn: "09:02 AM", checkOut: "05:45 PM", status: "Present", workHours: "8h 43m" },
  { id: 2, date: "2023-04-11", checkIn: "08:55 AM", checkOut: "06:10 PM", status: "Present", workHours: "9h 15m" },
  { id: 3, date: "2023-04-12", checkIn: "09:30 AM", checkOut: "05:30 PM", status: "Present", workHours: "8h 00m" },
  { id: 4, date: "2023-04-13", checkIn: "10:15 AM", checkOut: "06:30 PM", status: "Late", workHours: "8h 15m" },
  { id: 5, date: "2023-04-14", checkIn: "--:--", checkOut: "--:--", status: "Absent", workHours: "0h 00m" },
  { id: 6, date: "2023-04-17", checkIn: "09:05 AM", checkOut: "05:50 PM", status: "Present", workHours: "8h 45m" },
  { id: 7, date: "2023-04-18", checkIn: "08:58 AM", checkOut: "06:05 PM", status: "Present", workHours: "9h 07m" },
]

export const mockSummary: AttendanceSummary = {
  currentMonth: {
    present: 18,
    late: 2,
    absent: 1,
    workingDays: 21,
    attendancePercentage: 95.2,
    averageWorkHours: "8h 35m",
  },
  previousMonth: {
    present: 20,
    late: 1,
    absent: 1,
    workingDays: 22,
    attendancePercentage: 95.5,
    averageWorkHours: "8h 42m",
  },
}

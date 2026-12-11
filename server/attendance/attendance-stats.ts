import type { Attendance } from "@prisma/client"

// Weekdays only, both ends inclusive.
export function getWorkingDaysCount(startDate: Date, endDate: Date) {
  let count = 0
  const currentDate = new Date(startDate)

  while (currentDate <= endDate) {
    const dayOfWeek = currentDate.getDay()
    if (dayOfWeek !== 0 && dayOfWeek !== 6) count++
    currentDate.setDate(currentDate.getDate() + 1)
  }

  return count
}

// Average over days with both check-in and check-out, as "Xh Ym".
export function calculateAverageWorkHours(records: Attendance[]) {
  const completeRecords = records.filter((record) => record.checkIn && record.checkOut)
  if (completeRecords.length === 0) return "0h 0m"

  const totalMinutes = completeRecords.reduce((total, record) => {
    if (!record.checkIn || !record.checkOut) return total
    const diffMinutes =
      (new Date(record.checkOut).getTime() - new Date(record.checkIn).getTime()) / (1000 * 60)
    return total + diffMinutes
  }, 0)

  const averageMinutes = totalMinutes / completeRecords.length
  const hours = Math.floor(averageMinutes / 60)
  const minutes = Math.round(averageMinutes % 60)

  return `${hours}h ${minutes}m`
}

export function attendancePercentage(attendedDays: number, workingDays: number) {
  const percentage = workingDays > 0 ? (attendedDays / workingDays) * 100 : 100
  return parseFloat(percentage.toFixed(1))
}

export function countByStatus(records: { status: string }[], status: string) {
  return records.filter((record) => record.status === status).length
}

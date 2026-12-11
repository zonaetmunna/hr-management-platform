import type { Tenant } from "@/lib/tenant"
import {
  attendancePercentage,
  calculateAverageWorkHours,
  countByStatus,
  getWorkingDaysCount,
} from "@/server/attendance/attendance-stats"
import type { Attendance, Prisma } from "@prisma/client"

type CheckResult = { attendance: Attendance } | { rejection: string }

// "Today" starts at 8 AM, so anything earlier counts as the previous day.
function findTodayRecord(tenant: Tenant, now: Date) {
  const today8AM = new Date(now)
  today8AM.setHours(8, 0, 0, 0)

  return tenant.db.attendance.findFirst({
    where: {
      userId: tenant.userId,
      date: {
        gte: today8AM,
        lt: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1),
      },
    },
  })
}

// month is "YYYY-MM"; anything unparseable lists every record.
export async function getMyAttendance(tenant: Tenant, month: string | null) {
  const { db, userId } = tenant

  const where: Prisma.AttendanceWhereInput = { userId }
  if (month) {
    const [year, monthNumber] = month.split("-").map(Number)
    if (!isNaN(year) && !isNaN(monthNumber)) {
      where.date = { gte: new Date(year, monthNumber - 1, 1), lte: new Date(year, monthNumber, 0) }
    }
  }

  const records = await db.attendance.findMany({ where, orderBy: { date: "desc" } })

  const today = new Date()
  const currentYear = today.getFullYear()
  const currentMonth = today.getMonth()

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1)
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0)
  const currentMonthRecords = records.filter(
    (record) => new Date(record.date) >= firstDayOfMonth && new Date(record.date) <= lastDayOfMonth,
  )
  const workingDays = getWorkingDaysCount(firstDayOfMonth, lastDayOfMonth)
  const present = countByStatus(currentMonthRecords, "present")
  const late = countByStatus(currentMonthRecords, "late")

  const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1
  const prevMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear
  const firstDayOfPrevMonth = new Date(prevMonthYear, prevMonth, 1)
  const lastDayOfPrevMonth = new Date(prevMonthYear, prevMonth + 1, 0)

  const prevMonthRecords = await db.attendance.findMany({
    where: { userId, date: { gte: firstDayOfPrevMonth, lte: lastDayOfPrevMonth } },
  })
  const prevWorkingDays = getWorkingDaysCount(firstDayOfPrevMonth, lastDayOfPrevMonth)
  const prevPresent = countByStatus(prevMonthRecords, "present")
  const prevLate = countByStatus(prevMonthRecords, "late")

  const todayRecord = await findTodayRecord(tenant, today)

  return {
    records,
    summary: {
      currentMonth: {
        present,
        late,
        absent: countByStatus(currentMonthRecords, "absent"),
        workingDays,
        attendancePercentage: attendancePercentage(present + late, workingDays),
        averageWorkHours: calculateAverageWorkHours(currentMonthRecords),
      },
      previousMonth: {
        present: prevPresent,
        late: prevLate,
        absent: prevWorkingDays - prevPresent - prevLate,
        workingDays: prevWorkingDays,
        attendancePercentage: attendancePercentage(prevPresent + prevLate, prevWorkingDays),
        averageWorkHours: calculateAverageWorkHours(prevMonthRecords),
      },
    },
    todayRecord,
  }
}

// Arriving after 9:00 AM counts as late.
export async function checkIn(tenant: Tenant): Promise<CheckResult> {
  const now = new Date()
  if (await findTodayRecord(tenant, now)) return { rejection: "Attendance already recorded for today" }

  const standardStartTime = new Date(now)
  standardStartTime.setHours(9, 0, 0, 0)

  const attendance = await tenant.db.attendance.create({
    data: {
      organizationId: tenant.organization.id,
      userId: tenant.userId,
      date: now,
      checkIn: now,
      checkOut: null,
      status: now > standardStartTime ? "late" : "present",
    },
  })
  return { attendance }
}

export async function checkOut(tenant: Tenant): Promise<CheckResult> {
  const now = new Date()
  const todayRecord = await findTodayRecord(tenant, now)
  if (!todayRecord) return { rejection: "No check-in record found for today" }
  if (todayRecord.checkOut) return { rejection: "Check-out already recorded for today" }

  const attendance = await tenant.db.attendance.update({
    where: { id: todayRecord.id },
    data: { checkOut: now },
  })
  return { attendance }
}

import type { Tenant } from "@/lib/tenant"
import { Attendance, Leave } from "@prisma/client"

const DAY_MS = 1000 * 60 * 60 * 24
// Annual leave allowance until there is a leave policy to read it from.
const ANNUAL_LEAVE_ALLOWANCE = 20

function getWorkingDaysCount(startDate: Date, endDate: Date): number {
  let count = 0
  const currentDate = new Date(startDate)

  while (currentDate <= endDate) {
    const dayOfWeek = currentDate.getDay()
    if (dayOfWeek !== 0 && dayOfWeek !== 6) count++
    currentDate.setDate(currentDate.getDate() + 1)
  }

  return count
}

// Returns null when the signed-in user has no user row in this org.
export async function getEmployeeDashboard({ db, userId }: Tenant) {
  const user = await db.user.findUnique({ where: { id: userId }, include: { department: true } })
  if (!user) return null

  const [leaves, attendances, payslips, goals, announcements] = await Promise.all([
    db.leave.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 3 }),
    db.attendance.findMany({ where: { userId }, orderBy: { date: "desc" }, take: 30 }),
    db.payslip.findMany({
      where: { userId },
      orderBy: [{ year: "desc" }, { month: "desc" }],
      take: 3,
    }),
    db.goal.findMany({
      where: { userId, status: "In Progress" },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
    db.announcement.findMany({
      orderBy: { createdAt: "desc" },
      take: 3,
      include: { user: { select: { name: true } } },
    }),
  ])

  const today = new Date()
  const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1)

  const currentMonthAttendance = attendances.filter(
    (a: Attendance) => new Date(a.date) >= firstDayOfMonth && new Date(a.date) <= today,
  )
  const workingDaysCount = getWorkingDaysCount(firstDayOfMonth, today)
  const presentDaysCount = currentMonthAttendance.filter((a: Attendance) => a.status === "present").length
  const attendancePercentage =
    workingDaysCount > 0 ? Math.round((presentDaysCount / workingDaysCount) * 100) : 100

  const usedLeaves = leaves
    .filter(
      (l: Leave) => l.status === "APPROVED" && new Date(l.startDate).getFullYear() === today.getFullYear(),
    )
    .reduce((total: number, leave: Leave) => {
      const start = new Date(leave.startDate)
      const end = new Date(leave.endDate)
      return total + Math.ceil((end.getTime() - start.getTime()) / DAY_MS) + 1
    }, 0)

  const nextMonth = today.getMonth() === 11 ? 0 : today.getMonth() + 1
  const nextYear = today.getMonth() === 11 ? today.getFullYear() + 1 : today.getFullYear()
  const lastDayOfNextMonth = new Date(nextYear, nextMonth + 1, 0)

  const documents = await db.document.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 3,
  })

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      department: user.department?.name || null,
    },
    leaveBalance: {
      total: ANNUAL_LEAVE_ALLOWANCE,
      used: usedLeaves,
      remaining: ANNUAL_LEAVE_ALLOWANCE - usedLeaves,
    },
    attendance: {
      percentage: attendancePercentage,
      period: `${firstDayOfMonth.toLocaleDateString()} - ${today.toLocaleDateString()}`,
    },
    nextPayslip: {
      date: lastDayOfNextMonth.toISOString().split("T")[0],
      daysRemaining: Math.ceil((lastDayOfNextMonth.getTime() - today.getTime()) / DAY_MS),
    },
    unreadAnnouncements: announcements.length,
    recentLeaves: leaves,
    upcomingEvents: [
      {
        title: "Quarterly Review",
        type: "meeting",
        date: new Date(today.getFullYear(), today.getMonth() + 1, 15).toISOString(),
        time: "10:00 AM",
      },
      {
        title: "Team Building Event",
        type: "event",
        date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 20).toISOString(),
        time: "All Day",
      },
    ],
    goals,
    recentPayslips: payslips,
    documents,
  }
}

import type { Tenant } from "@/lib/tenant"
import {
  ATTENDANCE_RATE,
  mockRecentActivities,
  mockUpcomingEvents,
  ONBOARDING_IN_PROGRESS,
  PAYROLL_TOTAL,
} from "@/server/dashboard/hr-dashboard-mock"

function percentOf(part: number, total: number) {
  return total > 0 ? Math.round((part / total) * 100) : 0
}

export async function getHrDashboard({ db }: Tenant) {
  const totalEmployees = await db.user.count()

  const startOfMonth = new Date()
  startOfMonth.setDate(1)
  startOfMonth.setHours(0, 0, 0, 0)

  const newEmployees = await db.user.count({ where: { createdAt: { gte: startOfMonth } } })

  // Requests waiting on HR (already approved by a manager)
  const pendingLeaveRequests = await db.leave.count({ where: { status: "MANAGER_APPROVED" } })

  const departments = await db.department.findMany({
    include: { _count: { select: { users: true } } },
  })

  const departmentData = departments.map((dept: { id: string; name: string; _count: { users: number } }) => {
    const employeeCount = dept._count.users
    const percentage = totalEmployees > 0 ? Math.round((employeeCount / totalEmployees) * 1000) / 10 : 0
    return { id: dept.id, name: dept.name, employeeCount, percentage }
  })

  const upcomingEvents = mockUpcomingEvents()

  const totalLeaves = await db.leave.count({ where: { startDate: { gte: startOfMonth } } })
  const approvedLeaves = await db.leave.count({
    where: { status: "APPROVED", startDate: { gte: startOfMonth } },
  })
  const rejectedLeaves = await db.leave.count({
    where: { status: "REJECTED", startDate: { gte: startOfMonth } },
  })

  const leaveStats = {
    approved: approvedLeaves,
    approvedPercentage: percentOf(approvedLeaves, totalLeaves),
    pending: pendingLeaveRequests,
    pendingPercentage: percentOf(pendingLeaveRequests, totalLeaves),
    rejected: rejectedLeaves,
    rejectedPercentage: percentOf(rejectedLeaves, totalLeaves),
  }

  const payroll = {
    totalAmount: PAYROLL_TOTAL,
    employeeCount: totalEmployees,
    averageSalary: totalEmployees > 0 ? Math.round((PAYROLL_TOTAL / totalEmployees) * 100) / 100 : 0,
    paymentDate: new Date(new Date().getFullYear(), new Date().getMonth(), 30).toISOString(),
  }

  return {
    stats: {
      totalEmployees,
      newEmployees,
      pendingLeaveRequests,
      attendanceRate: ATTENDANCE_RATE,
      onboardingInProgress: ONBOARDING_IN_PROGRESS,
    },
    departments: departmentData,
    upcomingEvents,
    leaveStats,
    payroll,
    recentActivities: mockRecentActivities(),
  }
}

export interface HrDashboardData {
  stats: {
    totalEmployees: number
    newEmployees: number
    pendingLeaveRequests: number
    attendanceRate: number
    onboardingInProgress: number
  }
  departments: { id: number; name: string; employeeCount: number; percentage: number }[]
  upcomingEvents: { id: number; type: string; title: string; date: string }[]
  leaveStats: {
    approved: number
    approvedPercentage: number
    pending: number
    pendingPercentage: number
    rejected: number
    rejectedPercentage: number
  }
  payroll: {
    totalAmount: number
    employeeCount: number
    averageSalary: number
    paymentDate: string
  }
  recentActivities: {
    id: number
    userName: string
    userAvatar: string
    userInitials: string
    action: string
    timestamp: string
  }[]
}

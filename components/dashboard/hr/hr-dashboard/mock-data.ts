import type { HrDashboardData } from "@/components/dashboard/hr/hr-dashboard/types"

export const mockDashboardData: HrDashboardData = {
  stats: {
    totalEmployees: 125,
    newEmployees: 3,
    pendingLeaveRequests: 8,
    attendanceRate: 96.5,
    onboardingInProgress: 2,
  },
  departments: [
    { id: 1, name: "Engineering", employeeCount: 42, percentage: 33.6 },
    { id: 2, name: "Marketing", employeeCount: 18, percentage: 14.4 },
    { id: 3, name: "Finance", employeeCount: 15, percentage: 12.0 },
    { id: 4, name: "Human Resources", employeeCount: 12, percentage: 9.6 },
    { id: 5, name: "Operations", employeeCount: 38, percentage: 30.4 },
  ],
  upcomingEvents: [
    { id: 1, type: "birthday", title: "John Smith's Birthday", date: "2023-05-15T00:00:00Z" },
    { id: 2, type: "event", title: "Company Town Hall", date: "2023-05-17T14:00:00Z" },
    { id: 3, type: "review", title: "Quarterly Performance Reviews", date: "2023-05-20T00:00:00Z" },
    { id: 4, type: "event", title: "New Employee Orientation", date: "2023-05-22T09:00:00Z" },
  ],
  leaveStats: {
    approved: 15,
    approvedPercentage: 50,
    pending: 8,
    pendingPercentage: 27,
    rejected: 7,
    rejectedPercentage: 23,
  },
  payroll: {
    totalAmount: 875450,
    employeeCount: 125,
    averageSalary: 7003.60,
    paymentDate: "2023-04-30T00:00:00Z",
  },
  recentActivities: [
    {
      id: 1,
      userName: "Sarah Johnson",
      userAvatar: "/placeholder.svg",
      userInitials: "SJ",
      action: "Approved leave request for Michael Brown",
      timestamp: "2023-04-25T09:15:00Z",
    },
    {
      id: 2,
      userName: "David Wilson",
      userAvatar: "/placeholder.svg",
      userInitials: "DW",
      action: "Added new employee: Emma Thompson",
      timestamp: "2023-04-24T14:30:00Z",
    },
    {
      id: 3,
      userName: "Sarah Johnson",
      userAvatar: "/placeholder.svg",
      userInitials: "SJ",
      action: "Generated payroll for April 2023",
      timestamp: "2023-04-23T11:20:00Z",
    },
    {
      id: 4,
      userName: "Lisa Miller",
      userAvatar: "/placeholder.svg",
      userInitials: "LM",
      action: "Updated department structure",
      timestamp: "2023-04-22T16:45:00Z",
    },
  ],
}

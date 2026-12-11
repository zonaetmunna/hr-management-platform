export interface Department {
  id: string
  name: string
  employeeCount: number
}

export interface RecentActivity {
  id: string
  type: string
  user: string
  action: string
  timestamp: string
}

export interface SystemStatus {
  cpu: number
  memory: number
  storage: number
  lastBackup: string
}

export const departmentData: Department[] = [
  { id: "1", name: "Engineering", employeeCount: 312 },
  { id: "2", name: "Marketing", employeeCount: 156 },
  { id: "3", name: "Sales", employeeCount: 243 },
  { id: "4", name: "Finance", employeeCount: 87 },
  { id: "5", name: "HR", employeeCount: 42 },
]

export const recentActivities: RecentActivity[] = [
  { id: "1", type: "user", user: "John Doe", action: "Created a new user account", timestamp: "2 hours ago" },
  { id: "2", type: "leave", user: "Jane Smith", action: "Approved leave request", timestamp: "4 hours ago" },
  {
    id: "3",
    type: "department",
    user: "Admin",
    action: "Created new department: Design",
    timestamp: "Yesterday",
  },
  {
    id: "4",
    type: "payroll",
    user: "Finance Manager",
    action: "Processed monthly payroll",
    timestamp: "2 days ago",
  },
  { id: "5", type: "user", user: "HR Manager", action: "Updated employee profile", timestamp: "3 days ago" },
]

// Random usage figures until real server metrics exist.
export function createMockSystemStatus(): SystemStatus {
  return {
    cpu: Math.floor(Math.random() * 50) + 10,
    memory: Math.floor(Math.random() * 40) + 30,
    storage: Math.floor(Math.random() * 30) + 40,
    lastBackup: "2023-09-15 04:30 AM",
  }
}

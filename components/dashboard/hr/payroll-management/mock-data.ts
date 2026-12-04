export const payrollData = [
  {
    id: 1,
    employee: { name: "John Doe", email: "john.doe@example.com", avatar: "/placeholder.svg" },
    employeeId: "EMP001",
    department: "Engineering",
    position: "Senior Developer",
    salary: "$8,500.00",
    status: "Processed",
    paymentDate: "2023-04-30",
  },
  {
    id: 2,
    employee: { name: "Jane Smith", email: "jane.smith@example.com", avatar: "/placeholder.svg" },
    employeeId: "EMP002",
    department: "Marketing",
    position: "Marketing Manager",
    salary: "$7,200.00",
    status: "Processed",
    paymentDate: "2023-04-30",
  },
  {
    id: 3,
    employee: { name: "Robert Johnson", email: "robert.johnson@example.com", avatar: "/placeholder.svg" },
    employeeId: "EMP003",
    department: "Finance",
    position: "Financial Analyst",
    salary: "$6,800.00",
    status: "Pending",
    paymentDate: "2023-04-30",
  },
  {
    id: 4,
    employee: { name: "Emily Davis", email: "emily.davis@example.com", avatar: "/placeholder.svg" },
    employeeId: "EMP004",
    department: "Human Resources",
    position: "HR Specialist",
    salary: "$6,500.00",
    status: "Pending",
    paymentDate: "2023-04-30",
  },
  {
    id: 5,
    employee: { name: "Michael Wilson", email: "michael.wilson@example.com", avatar: "/placeholder.svg" },
    employeeId: "EMP005",
    department: "Engineering",
    position: "Frontend Developer",
    salary: "$7,000.00",
    status: "Processed",
    paymentDate: "2023-04-30",
  },
]

export type PayrollRecord = (typeof payrollData)[number]

export const payrollHistory = [
  {
    id: 1,
    period: "March 2023",
    totalEmployees: 125,
    totalAmount: "$875,450.00",
    processedDate: "2023-03-31",
    status: "Completed",
  },
  {
    id: 2,
    period: "February 2023",
    totalEmployees: 122,
    totalAmount: "$862,300.00",
    processedDate: "2023-02-28",
    status: "Completed",
  },
  {
    id: 3,
    period: "January 2023",
    totalEmployees: 120,
    totalAmount: "$845,750.00",
    processedDate: "2023-01-31",
    status: "Completed",
  },
]

export const departmentBreakdown = [
  { name: "Engineering", display: "$325,450.00 (37.2%)", share: 37.2 },
  { name: "Marketing", display: "$185,200.00 (21.2%)", share: 21.2 },
  { name: "Finance", display: "$156,800.00 (17.9%)", share: 17.9 },
  { name: "Human Resources", display: "$98,500.00 (11.3%)", share: 11.3 },
  { name: "Sales", display: "$109,500.00 (12.4%)", share: 12.4 },
]

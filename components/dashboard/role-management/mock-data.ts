export interface Role {
  id: number
  name: string
  description: string
  users: number
  permissions: number
  status: string
}

export const roles: Role[] = [
  {
    id: 1,
    name: "Admin",
    description: "Full system access with all permissions",
    users: 5,
    permissions: 42,
    status: "Active",
  },
  {
    id: 2,
    name: "HR Manager",
    description: "Manages HR functions and employee data",
    users: 12,
    permissions: 28,
    status: "Active",
  },
  {
    id: 3,
    name: "Team Lead",
    description: "Manages team members and projects",
    users: 24,
    permissions: 18,
    status: "Active",
  },
  {
    id: 4,
    name: "Employee",
    description: "Basic access to employee self-service",
    users: 98,
    permissions: 8,
    status: "Active",
  },
  {
    id: 5,
    name: "Contractor",
    description: "Limited access for external contractors",
    users: 15,
    permissions: 5,
    status: "Inactive",
  },
]

export const permissionGroups = [
  {
    title: "User Management",
    permissions: [
      { id: "perm-view-users", label: "View Users" },
      { id: "perm-create-users", label: "Create Users" },
      { id: "perm-edit-users", label: "Edit Users" },
      { id: "perm-delete-users", label: "Delete Users" },
    ],
  },
  {
    title: "Department Management",
    permissions: [
      { id: "perm-view-depts", label: "View Departments" },
      { id: "perm-create-depts", label: "Create Departments" },
      { id: "perm-edit-depts", label: "Edit Departments" },
      { id: "perm-delete-depts", label: "Delete Departments" },
    ],
  },
]

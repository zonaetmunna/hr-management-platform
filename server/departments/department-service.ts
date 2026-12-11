import { HttpError } from "@/lib/http-error"
import type { Tenant } from "@/lib/tenant"

export async function listDepartments({ db }: Tenant) {
  const departments = await db.department.findMany({
    include: { _count: { select: { users: true } } },
    orderBy: { name: "asc" },
  })
  return departments.map((dept) => ({
    id: dept.id,
    name: dept.name,
    description: dept.description,
    employeeCount: dept._count.users,
  }))
}

export async function createDepartment(
  { db, organization }: Tenant,
  input: { name?: string; description?: string },
) {
  if (!input.name) throw new HttpError(400, "Department name is required")

  const existing = await db.department.findFirst({ where: { name: input.name } })
  if (existing) throw new HttpError(400, "Department with this name already exists")

  return db.department.create({
    data: { organizationId: organization.id, name: input.name, description: input.description || null },
  })
}

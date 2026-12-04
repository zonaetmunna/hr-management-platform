import { HttpError } from "@/lib/http-error"
import type { Tenant } from "@/lib/tenant"
import type { User } from "@prisma/client"

export type NewEmployeeDocument = {
  name?: string
  category?: string
  url?: string
  size?: string
  uploadedBy?: string
}

export async function findCurrentUser(tenant: Tenant) {
  const user = await tenant.db.user.findUnique({ where: { id: tenant.userId } })
  if (!user) throw new HttpError(404, "User not found")
  return user
}

// Owners and HR see everything, managers their department plus their own, employees their own.
export async function listVisibleDocuments(tenant: Tenant) {
  const user = await findCurrentUser(tenant)
  const { db, role } = tenant

  if (role === "OWNER" || role === "HR_ADMIN") {
    return db.document.findMany({ orderBy: { dateUploaded: "desc" } })
  }

  if (role === "MANAGER") {
    const teamMembers = await db.user.findMany({
      where: { departmentId: user.departmentId },
      select: { id: true },
    })
    return db.document.findMany({
      where: {
        OR: [{ userId: { in: teamMembers.map((member) => member.id) } }, { userId: user.id }],
      },
      orderBy: { dateUploaded: "desc" },
    })
  }

  return db.document.findMany({ where: { userId: user.id }, orderBy: { dateUploaded: "desc" } })
}

export function createEmployeeDocument(tenant: Tenant, user: User, data: NewEmployeeDocument) {
  return tenant.db.document.create({
    data: {
      organizationId: tenant.organization.id,
      name: data.name!,
      category: data.category!,
      uploadedBy: data.uploadedBy || user.name || user.email,
      dateUploaded: new Date(),
      size: data.size || "0 KB",
      url: data.url!,
      userId: user.id,
    },
  })
}

// People can delete their own documents; owners and HR can delete any.
export async function deleteEmployeeDocument(tenant: Tenant, user: User, documentId: string) {
  const document = await tenant.db.document.findUnique({ where: { id: documentId } })
  if (!document) throw new HttpError(404, "Document not found")

  if (document.userId !== user.id && tenant.role !== "OWNER" && tenant.role !== "HR_ADMIN") {
    throw new HttpError(403, "You do not have permission to delete this document")
  }

  await tenant.db.document.delete({ where: { id: documentId } })
}

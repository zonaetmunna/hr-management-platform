import { getInitials } from "@/lib/format"
import { HttpError } from "@/lib/http-error"
import type { Tenant } from "@/lib/tenant"
import type { DocumentFilter, DocumentInput } from "@/server/documents/document-schema"
import type { Prisma } from "@prisma/client"

export async function listDocuments(tenant: Tenant, filter: DocumentFilter) {
  const { userId, category, search, page = 1, limit = 20 } = filter

  const where: Prisma.DocumentWhereInput = {}
  if (userId) where.userId = userId
  if (category) where.category = category
  if (search) where.OR = [{ name: { contains: search, mode: "insensitive" } }]

  const total = await tenant.db.document.count({ where })

  const documents = await tenant.db.document.findMany({
    where,
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          position: true,
          avatar: true,
          department: { select: { id: true, name: true } },
        },
      },
    },
    orderBy: [{ dateUploaded: "desc" }],
    skip: (page - 1) * limit,
    take: limit,
  })

  return {
    documents: documents.map((doc) => ({
      ...doc,
      user: { ...doc.user, initials: getInitials(doc.user.name) },
    })),
    pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
  }
}

// Stores metadata only; the file itself lives at `url`.
export async function createDocument(tenant: Tenant, input: DocumentInput) {
  const { name, category, userId, size, url } = input

  const user = await tenant.db.user.findUnique({ where: { id: userId } })
  if (!user) throw new HttpError(404, "User not found")

  return tenant.db.document.create({
    data: {
      organizationId: tenant.organization.id,
      name,
      category,
      userId,
      size,
      url,
      uploadedBy: tenant.userName || "HR Admin",
      dateUploaded: new Date(),
    },
    include: { user: { select: { name: true, email: true, position: true } } },
  })
}

export async function deleteDocument(tenant: Tenant, id: string) {
  const document = await tenant.db.document.findUnique({ where: { id } })
  if (!document) throw new HttpError(404, "Document not found")

  await tenant.db.document.delete({ where: { id } })
}

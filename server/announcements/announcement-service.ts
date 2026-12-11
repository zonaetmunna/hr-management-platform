import { HttpError } from "@/lib/http-error"
import type { Tenant } from "@/lib/tenant"
import type { Prisma, User } from "@prisma/client"

export type AnnouncementInput = {
  title?: string
  content?: string
  author?: string
  category?: string
  isImportant?: boolean
}

export type AnnouncementFilter = {
  category: string | null
  isImportant: boolean
}

export function listAnnouncements({ db }: Tenant, filter: AnnouncementFilter) {
  const whereCondition: Prisma.AnnouncementWhereInput = {}
  if (filter.category) whereCondition.category = filter.category
  if (filter.isImportant) whereCondition.isImportant = true

  return db.announcement.findMany({
    where: whereCondition,
    orderBy: { date: "desc" },
    include: { user: { select: { name: true, email: true } } },
  })
}

export function createAnnouncement({ db, organization }: Tenant, user: User, data: AnnouncementInput) {
  if (!data.title || !data.content || !data.category) {
    throw new HttpError(400, "Title, content and category are required")
  }
  return db.announcement.create({
    data: {
      organizationId: organization.id,
      title: data.title,
      content: data.content,
      date: new Date(),
      author: data.author || user.name || user.email,
      category: data.category,
      isImportant: data.isImportant || false,
      userId: user.id,
    },
  })
}

export async function deleteAnnouncement({ db, role }: Tenant, user: User, announcementId: string) {
  const announcement = await db.announcement.findUnique({ where: { id: announcementId } })
  if (!announcement) throw new HttpError(404, "Announcement not found")

  if (announcement.userId !== user.id && role !== "OWNER" && role !== "HR_ADMIN") {
    throw new HttpError(403, "You do not have permission to delete this announcement")
  }

  await db.announcement.delete({ where: { id: announcementId } })
}

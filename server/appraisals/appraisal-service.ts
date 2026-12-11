import { getInitials } from "@/lib/format"
import { HttpError } from "@/lib/http-error"
import type { Tenant } from "@/lib/tenant"
import {
  APPRAISAL_STATUSES,
  type AppraisalFilter,
  type AppraisalInput,
  type AppraisalUpdate,
} from "@/server/appraisals/appraisal-schema"
import type { Prisma } from "@prisma/client"

const DEFAULT_PAGE = 1
const DEFAULT_LIMIT = 20

const personWithDepartment = {
  select: {
    id: true,
    name: true,
    email: true,
    position: true,
    avatar: true,
    department: { select: { id: true, name: true } },
  },
} as const

export async function listAppraisals({ db }: Tenant, filter: AppraisalFilter) {
  const { userId, department, giverId, status, type, page = DEFAULT_PAGE, limit = DEFAULT_LIMIT } = filter

  const where: Prisma.FeedbackWhereInput = {}
  // userId filters on the person being appraised.
  if (userId) where.receiverId = userId
  if (giverId) where.giverId = giverId
  if (department) where.receiver = { departmentId: department }
  if (status) where.status = status
  if (type) where.type = type

  const totalRecords = await db.feedback.count({ where })
  const skip = (page - 1) * limit
  const totalPages = Math.ceil(totalRecords / limit)

  const appraisals = await db.feedback.findMany({
    where,
    include: { giver: personWithDepartment, receiver: personWithDepartment },
    orderBy: [{ createdAt: "desc" }],
    skip,
    take: limit,
  })

  const formattedAppraisals = appraisals.map((appraisal) => ({
    ...appraisal,
    giver: { ...appraisal.giver, initials: getInitials(appraisal.giver.name) },
    receiver: { ...appraisal.receiver, initials: getInitials(appraisal.receiver.name) },
  }))

  const statusCounts = { Draft: 0, Submitted: 0, Completed: 0, Archived: 0 }
  formattedAppraisals.forEach((a) => {
    statusCounts[a.status as keyof typeof statusCounts]++
  })

  return {
    appraisals: formattedAppraisals,
    stats: { statusCounts, total: totalRecords },
    pagination: { total: totalRecords, page, limit, totalPages },
  }
}

export async function createAppraisal({ db, organization }: Tenant, input: AppraisalInput) {
  const { title, content, type, status, giverId, receiverId, dueDate } = input

  const giver = await db.user.findUnique({ where: { id: giverId } })
  if (!giver) throw new HttpError(404, "Giver not found")

  const receiver = await db.user.findUnique({ where: { id: receiverId } })
  if (!receiver) throw new HttpError(404, "Receiver not found")

  // metrics are validated but not stored yet; there is no table for them.
  return db.feedback.create({
    data: {
      organizationId: organization.id,
      title,
      content,
      type,
      status,
      giverId,
      receiverId,
      dueDate: dueDate ? new Date(dueDate) : undefined,
    },
    include: {
      giver: { select: { name: true, email: true, position: true } },
      receiver: { select: { name: true, email: true, position: true } },
    },
  })
}

export async function updateAppraisal({ db }: Tenant, body: AppraisalUpdate) {
  const existingAppraisal = await db.feedback.findUnique({ where: { id: body.id } })
  if (!existingAppraisal) throw new HttpError(404, "Appraisal not found")

  const updateData: Prisma.FeedbackUpdateInput = {}
  if (body.title !== undefined) updateData.title = body.title
  if (body.content !== undefined) updateData.content = body.content
  if (body.status !== undefined) {
    if (!(APPRAISAL_STATUSES as readonly string[]).includes(body.status)) {
      throw new HttpError(400, "Invalid status. Must be one of: Draft, Submitted, Completed, Archived")
    }
    updateData.status = body.status
  }
  if (body.dueDate !== undefined) {
    updateData.dueDate = body.dueDate ? new Date(body.dueDate) : null
  }

  const appraisal = await db.feedback.update({
    where: { id: body.id },
    data: updateData,
    include: {
      giver: { select: { id: true, name: true, email: true, position: true } },
      receiver: { select: { id: true, name: true, email: true, position: true } },
    },
  })

  let message = "Appraisal updated successfully"
  if (body.status === "Completed") {
    message = "Appraisal has been completed"
  } else if (body.status === "Archived") {
    message = "Appraisal has been archived"
  }

  return { appraisal, message }
}

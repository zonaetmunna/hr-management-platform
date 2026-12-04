import { HttpError } from "@/lib/http-error"
import type { Tenant } from "@/lib/tenant"
import type { Ticket, TicketData, TicketWhereCondition } from "@/server/support/ticket-types"
import type { User } from "@prisma/client"

export type TicketFilter = {
  status: string | null
  department: string | null
}

const person = { select: { id: true, name: true, email: true } } as const

const ticketWithMessages = {
  creator: person,
  assignedTo: person,
  messages: {
    include: { user: person },
    orderBy: { createdAt: "asc" },
  },
} as const

function isStaff(role: Tenant["role"]) {
  return role === "OWNER" || role === "HR_ADMIN"
}

export async function getTicket({ db, role }: Tenant, user: User, ticketId: string) {
  const ticket = await db.supportTicket.findUnique({
    where: { id: ticketId },
    include: ticketWithMessages,
  })
  if (!ticket) throw new HttpError(404, "Ticket not found")

  if (ticket.creatorId !== user.id &&
      ticket.assignedId !== user.id &&
      !isStaff(role) &&
      user.departmentId?.toLowerCase() !== ticket.department.toLowerCase()) {
    throw new HttpError(403, "You do not have permission to view this ticket")
  }

  return ticket
}

// Staff see every ticket; people in a department see that department's tickets
// plus their own; everyone else only sees tickets they created.
export async function listTickets({ db, role }: Tenant, user: User, filter: TicketFilter) {
  let whereCondition: TicketWhereCondition = {}
  if (filter.status) whereCondition.status = filter.status
  if (filter.department) whereCondition.department = filter.department

  if (isStaff(role)) {
    // no extra restriction
  } else if (user.departmentId) {
    whereCondition = {
      ...whereCondition,
      OR: [
        { department: user.departmentId },
        { creatorId: user.id },
        { assignedId: user.id },
      ],
    }
  } else {
    whereCondition.creatorId = user.id
  }

  const tickets = await db.supportTicket.findMany({
    where: whereCondition,
    include: {
      creator: { select: { name: true, email: true } },
      assignedTo: { select: { name: true, email: true } },
      _count: { select: { messages: true } },
    },
    orderBy: { updatedAt: "desc" },
  })

  const activeTickets = tickets.filter((ticket: Ticket) => ticket.status !== "Resolved").length
  const resolvedTickets = tickets.filter((ticket: Ticket) => ticket.status === "Resolved").length

  return {
    tickets,
    stats: { activeTickets, resolvedTickets, totalTickets: tickets.length },
  }
}

export async function createTicket({ db, organization, role }: Tenant, user: User, data: TicketData) {
  const ticket = await db.supportTicket.create({
    data: {
      organizationId: organization.id,
      title: data.title!,
      description: data.description!,
      department: data.department!,
      status: data.status || "Pending",
      priority: data.priority || "Normal",
      creatorId: user.id,
      // Only staff can assign a ticket when creating it.
      assignedId: data.assignedId && isStaff(role) ? data.assignedId : undefined,
    },
  })

  if (data.message) {
    await db.ticketMessage.create({
      data: { organizationId: organization.id, content: data.message, userId: user.id, ticketId: ticket.id },
    })
  }

  return ticket
}

export async function updateTicket({ db, organization, role }: Tenant, user: User, data: TicketData) {
  const ticketId = data.id!
  const existingTicket = await db.supportTicket.findUnique({ where: { id: ticketId } })
  if (!existingTicket) throw new HttpError(404, "Ticket not found")

  const canUpdateTicket = isStaff(role) ||
    existingTicket.creatorId === user.id ||
    existingTicket.assignedId === user.id ||
    user.departmentId?.toLowerCase() === existingTicket.department.toLowerCase()
  if (!canUpdateTicket) throw new HttpError(403, "You do not have permission to update this ticket")

  if (data.message) {
    await db.ticketMessage.create({
      data: { organizationId: organization.id, content: data.message, userId: user.id, ticketId },
    })
  }

  // Status, priority and assignee are only changed by staff or the assignee.
  const updateData: Partial<Ticket> = {}
  if (isStaff(role) || existingTicket.assignedId === user.id) {
    if (data.status !== undefined) updateData.status = data.status
    if (data.priority !== undefined) updateData.priority = data.priority
    if (data.assignedId !== undefined) updateData.assignedId = data.assignedId
  }

  if (Object.keys(updateData).length > 0) {
    await db.supportTicket.update({ where: { id: ticketId }, data: updateData })
  }

  return db.supportTicket.findUnique({ where: { id: ticketId }, include: ticketWithMessages })
}

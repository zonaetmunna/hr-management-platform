export interface TicketWhereCondition {
  status?: string
  department?: string
  creatorId?: string
  assignedId?: string
  OR?: Array<{
    department?: string
    creatorId?: string
    assignedId?: string
  }>
}

export interface Ticket {
  id: string
  title: string
  description: string
  department: string
  status: string
  priority: string
  creatorId: string
  assignedId?: string
  createdAt: Date
  updatedAt: Date
}

export interface TicketData {
  id?: string
  title?: string
  description?: string
  department?: string
  status?: string
  priority?: string
  assignedId?: string
  message?: string
}

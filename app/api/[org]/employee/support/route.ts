import { errorResponse } from "@/lib/api-error"
import { getTenant } from "@/lib/tenant"
import { createTicket, getTicket, listTickets, updateTicket } from "@/server/support/ticket-service"
import type { TicketData } from "@/server/support/ticket-types"
import { findCurrentUser } from "@/server/users/current-user"
import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const tenant = await getTenant()
    const user = await findCurrentUser(tenant)
    const { searchParams } = new URL(request.url)
    const ticketId = searchParams.get("id")

    if (ticketId) {
      return NextResponse.json(await getTicket(tenant, user, ticketId))
    }

    return NextResponse.json(
      await listTickets(tenant, user, {
        status: searchParams.get("status"),
        department: searchParams.get("department"),
      }),
    )
  } catch (error) {
    return errorResponse(error, "Error fetching support tickets:")
  }
}

export async function POST(request: NextRequest) {
  try {
    const tenant = await getTenant()
    const user = await findCurrentUser(tenant)
    const data = (await request.json()) as TicketData

    if (!data.title || !data.description || !data.department) {
      return NextResponse.json(
        { error: "Missing required fields: title, description, department" },
        { status: 400 },
      )
    }

    return NextResponse.json(await createTicket(tenant, user, data), { status: 201 })
  } catch (error) {
    return errorResponse(error, "Error creating support ticket:")
  }
}

export async function PUT(request: NextRequest) {
  try {
    const tenant = await getTenant()
    const user = await findCurrentUser(tenant)
    const data = (await request.json()) as TicketData

    if (!data.id) {
      return NextResponse.json({ error: "Ticket ID is required" }, { status: 400 })
    }

    return NextResponse.json(await updateTicket(tenant, user, data))
  } catch (error) {
    return errorResponse(error, "Error updating support ticket:")
  }
}

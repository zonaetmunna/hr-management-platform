import { errorResponse } from "@/lib/api-error"
import { requireUserId } from "@/lib/session"
import { acceptInvite } from "@/server/invites/invite-service"
import { NextResponse } from "next/server"

type Params = { params: Promise<{ token: string }> }

export async function POST(_request: Request, { params }: Params) {
  try {
    const userId = await requireUserId()
    const { token } = await params
    const organization = await acceptInvite(token, userId)
    return NextResponse.json(organization)
  } catch (error) {
    return errorResponse(error, "error accepting invite:")
  }
}

import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { createInvite, createInviteSchema, listPendingInvites } from "@/server/invites/invite-service"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN")
    return NextResponse.json(await listPendingInvites(tenant))
  } catch (error) {
    return errorResponse(error, "error listing invites:")
  }
}

// No email is sent; the response carries the link for the admin to share.
export async function POST(request: Request) {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN")
    const parsed = createInviteSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid invite", details: parsed.error.errors }, { status: 400 })
    }
    return NextResponse.json(await createInvite(tenant, parsed.data), { status: 201 })
  } catch (error) {
    return errorResponse(error, "error creating invite:")
  }
}

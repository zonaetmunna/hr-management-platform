import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { updateMemberSchema } from "@/server/members/member-schema"
import { getMember, removeMember, updateMember } from "@/server/members/member-service"
import { NextResponse } from "next/server"

type Params = { params: Promise<{ userId: string }> }

export async function GET(_request: Request, { params }: Params) {
  try {
    const tenant = await requireRole("OWNER")
    const { userId } = await params
    return NextResponse.json(await getMember(tenant, userId))
  } catch (error) {
    return errorResponse(error, "error fetching user:")
  }
}

export async function PATCH(request: Request, { params }: Params) {
  try {
    const tenant = await requireRole("OWNER")
    const { userId } = await params
    const parsed = updateMemberSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid user data", details: parsed.error.errors }, { status: 400 })
    }
    return NextResponse.json(await updateMember(tenant, userId, parsed.data))
  } catch (error) {
    return errorResponse(error, "error updating user:")
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  try {
    const tenant = await requireRole("OWNER")
    const { userId } = await params
    await removeMember(tenant, userId)
    return NextResponse.json({ message: "User removed from organization" })
  } catch (error) {
    return errorResponse(error, "error removing user:")
  }
}

import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { createMemberSchema } from "@/server/members/member-schema"
import { createMember, listMembers } from "@/server/members/member-service"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const tenant = await requireRole("OWNER")
    return NextResponse.json(await listMembers(tenant))
  } catch (error) {
    return errorResponse(error, "error listing users:")
  }
}

export async function POST(request: Request) {
  try {
    const tenant = await requireRole("OWNER")
    const parsed = createMemberSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid user data", details: parsed.error.errors }, { status: 400 })
    }
    return NextResponse.json(await createMember(tenant, parsed.data), { status: 201 })
  } catch (error) {
    return errorResponse(error, "error creating user:")
  }
}

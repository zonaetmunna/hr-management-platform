import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { buildLeavePolicy, findLeavePolicy } from "@/server/leave-policies/leave-policy-mock"
import { NextResponse } from "next/server"

type Params = { params: Promise<{ id: string }> }

export async function GET(_request: Request, { params }: Params) {
  try {
    await requireRole("OWNER", "HR_ADMIN")
    return NextResponse.json(findLeavePolicy((await params).id))
  } catch (error) {
    return errorResponse(error, "Error fetching leave policy:")
  }
}

export async function PUT(request: Request, { params }: Params) {
  try {
    await requireRole("OWNER")
    const leavePolicy = buildLeavePolicy((await params).id, await request.json())
    return NextResponse.json({ leavePolicy, message: "Leave policy updated successfully" })
  } catch (error) {
    return errorResponse(error, "Error updating leave policy:")
  }
}

export async function DELETE() {
  try {
    await requireRole("OWNER")
    return NextResponse.json({ message: "Leave policy deleted successfully" })
  } catch (error) {
    return errorResponse(error, "Error deleting leave policy:")
  }
}

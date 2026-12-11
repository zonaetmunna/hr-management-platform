import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { buildLeavePolicy, listLeavePolicies } from "@/server/leave-policies/leave-policy-mock"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    await requireRole("OWNER", "HR_ADMIN")
    return NextResponse.json(listLeavePolicies())
  } catch (error) {
    return errorResponse(error, "Error fetching leave policies:")
  }
}

export async function POST(request: Request) {
  try {
    await requireRole("OWNER")
    const leavePolicy = buildLeavePolicy(Date.now().toString(), await request.json())
    return NextResponse.json({ leavePolicy, message: "Leave policy created successfully" }, { status: 201 })
  } catch (error) {
    return errorResponse(error, "Error creating leave policy:")
  }
}

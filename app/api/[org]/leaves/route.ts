import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { listApprovalQueue } from "@/server/leaves/leave-service"
import { NextResponse } from "next/server"

// Requests waiting on the caller: managers see new ones, HR sees manager-approved ones.
export async function GET() {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN", "MANAGER")
    return NextResponse.json(await listApprovalQueue(tenant))
  } catch (error) {
    return errorResponse(error, "error loading leave queue:")
  }
}

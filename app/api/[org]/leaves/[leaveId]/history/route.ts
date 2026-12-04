import { errorResponse } from "@/lib/api-error"
import { getTenant } from "@/lib/tenant"
import { getLeaveHistory } from "@/server/leaves/leave-service"
import { NextResponse } from "next/server"

type Params = { params: Promise<{ leaveId: string }> }

export async function GET(_request: Request, { params }: Params) {
  try {
    const tenant = await getTenant()
    const { leaveId } = await params
    return NextResponse.json(await getLeaveHistory(tenant, leaveId))
  } catch (error) {
    return errorResponse(error, "error loading leave history:")
  }
}

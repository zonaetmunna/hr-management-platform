import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { leaveDecisionSchema } from "@/server/leaves/leave-schema"
import { decideLeave } from "@/server/leaves/leave-service"
import { NextResponse } from "next/server"

type Params = { params: Promise<{ leaveId: string }> }

export async function POST(request: Request, { params }: Params) {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN", "MANAGER")
    const { leaveId } = await params
    const parsed = leaveDecisionSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid decision", details: parsed.error.errors }, { status: 400 })
    }

    const leave = await decideLeave(tenant, leaveId, parsed.data.decision, parsed.data.note)
    return NextResponse.json(leave)
  } catch (error) {
    return errorResponse(error, "error deciding leave:")
  }
}

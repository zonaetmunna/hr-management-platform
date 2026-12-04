import { errorResponse } from "@/lib/api-error"
import { getTenant } from "@/lib/tenant"
import { leaveRequestSchema } from "@/server/leaves/leave-schema"
import { requestLeave } from "@/server/leaves/leave-service"
import { NextResponse } from "next/server"

/**
 * GET /api/employee/leaves
 * 
 * Fetch leave requests for the authenticated employee.
 * 
 * @returns {Promise<NextResponse>} JSON response with leave data
 */
export async function GET() {
  try {
    const { db, userId } = await getTenant()

    // Get all leave requests for the user
    const leaves = await db.leave.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    // Get leave balances (in a real app, this would be calculated based on company policy)
    const leaveBalances = {
      annual: {
        total: 30,
        used: 10,
        remaining: 20
      },
      sick: {
        total: 15,
        used: 3,
        remaining: 12
      },
      personal: {
        total: 5,
        used: 0,
        remaining: 5
      }
    }

    return NextResponse.json({
      leaves,
      balances: leaveBalances
    })
  } catch (error) {
    return errorResponse(error, "[EMPLOYEE_LEAVES_GET]")
  }
}

export async function POST(request: Request) {
  try {
    const tenant = await getTenant()
    const parsed = leaveRequestSchema.safeParse(await request.json())

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid leave request", details: parsed.error.errors }, { status: 400 })
    }

    return NextResponse.json(await requestLeave(tenant, parsed.data), { status: 201 })
  } catch (error) {
    return errorResponse(error, "[EMPLOYEE_LEAVES_POST]")
  }
}

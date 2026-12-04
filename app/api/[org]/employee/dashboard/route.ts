import { errorResponse } from "@/lib/api-error"
import { getTenant } from "@/lib/tenant"
import { getEmployeeDashboard } from "@/server/dashboard/employee-dashboard-service"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const dashboard = await getEmployeeDashboard(await getTenant())
    if (!dashboard) {
      return new NextResponse("User not found", { status: 404 })
    }
    return NextResponse.json(dashboard)
  } catch (error) {
    return errorResponse(error, "[EMPLOYEE_DASHBOARD_GET]")
  }
}

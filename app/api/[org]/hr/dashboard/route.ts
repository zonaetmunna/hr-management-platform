import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { getHrDashboard } from "@/server/dashboard/hr-dashboard-service"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN")
    return NextResponse.json(await getHrDashboard(tenant))
  } catch (error) {
    return errorResponse(error, "Error fetching HR dashboard data:")
  }
}

import { errorResponse } from "@/lib/api-error"
import { getTenant } from "@/lib/tenant"
import { checkIn, checkOut, getMyAttendance } from "@/server/attendance/employee-attendance-service"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const tenant = await getTenant()
    const month = new URL(request.url).searchParams.get("month")
    return NextResponse.json(await getMyAttendance(tenant, month))
  } catch (error) {
    return errorResponse(error, "[EMPLOYEE_ATTENDANCE_GET]")
  }
}

export async function POST() {
  try {
    const result = await checkIn(await getTenant())
    if ("rejection" in result) return new NextResponse(result.rejection, { status: 400 })
    return NextResponse.json(result.attendance)
  } catch (error) {
    return errorResponse(error, "[EMPLOYEE_ATTENDANCE_POST]")
  }
}

export async function PUT() {
  try {
    const result = await checkOut(await getTenant())
    if ("rejection" in result) return new NextResponse(result.rejection, { status: 400 })
    return NextResponse.json(result.attendance)
  } catch (error) {
    return errorResponse(error, "[EMPLOYEE_ATTENDANCE_PUT]")
  }
}

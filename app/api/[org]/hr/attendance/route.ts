import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import {
  attendanceEntrySchema,
  attendanceFilterSchema,
  attendanceUpdateSchema,
} from "@/server/attendance/attendance-schema"
import {
  assertAttendanceExists,
  createAttendance,
  listAttendance,
  updateAttendance,
} from "@/server/attendance/attendance-service"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN")
    const searchParams = Object.fromEntries(new URL(request.url).searchParams.entries())
    const parsed = attendanceFilterSchema.safeParse(searchParams)
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid query parameters", details: parsed.error.errors },
        { status: 400 },
      )
    }

    return NextResponse.json(await listAttendance(tenant, parsed.data))
  } catch (error) {
    return errorResponse(error, "Error fetching attendance records:")
  }
}

export async function POST(request: Request) {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN")
    const parsed = attendanceEntrySchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid attendance data", details: parsed.error.errors },
        { status: 400 },
      )
    }

    const attendance = await createAttendance(tenant, parsed.data)
    return NextResponse.json(
      { attendance, message: "Attendance record created successfully" },
      { status: 201 },
    )
  } catch (error) {
    return errorResponse(error, "Error creating attendance record:")
  }
}

export async function PUT(request: Request) {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN")
    const body = await request.json()
    if (!body.id) {
      return NextResponse.json({ error: "Attendance ID is required" }, { status: 400 })
    }

    // The existence check runs before validation so a missing record still returns 404.
    await assertAttendanceExists(tenant, body.id)

    const parsed = attendanceUpdateSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid update data", details: parsed.error.errors },
        { status: 400 },
      )
    }

    const attendance = await updateAttendance(tenant, parsed.data)
    return NextResponse.json({ attendance, message: "Attendance record updated successfully" })
  } catch (error) {
    return errorResponse(error, "Error updating attendance record:")
  }
}

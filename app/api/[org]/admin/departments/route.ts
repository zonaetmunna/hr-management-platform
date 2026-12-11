import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { createDepartment, listDepartments } from "@/server/departments/department-service"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    return NextResponse.json(await listDepartments(await requireRole("OWNER", "HR_ADMIN")))
  } catch (error) {
    return errorResponse(error, "Error fetching departments:")
  }
}

export async function POST(request: Request) {
  try {
    const tenant = await requireRole("OWNER")
    const department = await createDepartment(tenant, await request.json())
    return NextResponse.json({ department, message: "Department created successfully" }, { status: 201 })
  } catch (error) {
    return errorResponse(error, "Error creating department:")
  }
}

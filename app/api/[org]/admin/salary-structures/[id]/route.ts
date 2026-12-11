import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { buildSalaryStructure, findSalaryStructure } from "@/server/salary-structures/salary-structure-mock"
import { NextResponse } from "next/server"

type Params = { params: Promise<{ id: string }> }

export async function GET(_request: Request, { params }: Params) {
  try {
    await requireRole("OWNER", "HR_ADMIN")
    return NextResponse.json(findSalaryStructure((await params).id))
  } catch (error) {
    return errorResponse(error, "Error fetching salary structure:")
  }
}

export async function PUT(request: Request, { params }: Params) {
  try {
    await requireRole("OWNER")
    const salaryStructure = buildSalaryStructure((await params).id, await request.json())
    return NextResponse.json({ salaryStructure, message: "Salary structure updated successfully" })
  } catch (error) {
    return errorResponse(error, "Error updating salary structure:")
  }
}

export async function DELETE() {
  try {
    await requireRole("OWNER")
    return NextResponse.json({ message: "Salary structure deleted successfully" })
  } catch (error) {
    return errorResponse(error, "Error deleting salary structure:")
  }
}

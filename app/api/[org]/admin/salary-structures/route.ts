import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { buildSalaryStructure, listSalaryStructures } from "@/server/salary-structures/salary-structure-mock"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    await requireRole("OWNER", "HR_ADMIN")
    return NextResponse.json(listSalaryStructures())
  } catch (error) {
    return errorResponse(error, "Error fetching salary structures:")
  }
}

export async function POST(request: Request) {
  try {
    await requireRole("OWNER")
    const salaryStructure = buildSalaryStructure(Date.now().toString(), await request.json())
    return NextResponse.json(
      { salaryStructure, message: "Salary structure created successfully" },
      { status: 201 },
    )
  } catch (error) {
    return errorResponse(error, "Error creating salary structure:")
  }
}

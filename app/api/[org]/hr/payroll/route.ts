import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { payrollFilterSchema, payslipSchema, type PayslipUpdate } from "@/server/payroll/payroll-schema"
import { createPayslip, listPayroll, updatePayslip } from "@/server/payroll/payroll-service"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN")
    const searchParams = Object.fromEntries(new URL(request.url).searchParams.entries())
    const parsed = payrollFilterSchema.safeParse(searchParams)
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid query parameters", details: parsed.error.errors },
        { status: 400 },
      )
    }

    return NextResponse.json(await listPayroll(tenant, parsed.data))
  } catch (error) {
    return errorResponse(error, "Error fetching payroll data:")
  }
}

export async function POST(request: Request) {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN")
    const parsed = payslipSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payslip data", details: parsed.error.errors },
        { status: 400 },
      )
    }

    const payslip = await createPayslip(tenant, parsed.data)
    return NextResponse.json({ payslip, message: "Payslip created successfully" }, { status: 201 })
  } catch (error) {
    return errorResponse(error, "Error creating payslip:")
  }
}

export async function PUT(request: Request) {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN")
    const body: PayslipUpdate = await request.json()
    if (!body.id) {
      return NextResponse.json({ error: "Payslip ID is required" }, { status: 400 })
    }

    return NextResponse.json(await updatePayslip(tenant, body))
  } catch (error) {
    return errorResponse(error, "Error updating payslip:")
  }
}

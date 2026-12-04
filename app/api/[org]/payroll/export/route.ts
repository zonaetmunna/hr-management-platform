import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { exportMonthSchema, payrollCsvStream } from "@/server/payroll/payroll-export"
import { NextResponse } from "next/server"

// GET /api/<org>/payroll/export?month=2026-11
export async function GET(request: Request) {
  try {
    const { db, organization } = await requireRole("OWNER", "HR_ADMIN")
    const month = new URL(request.url).searchParams.get("month") ?? ""
    const parsed = exportMonthSchema.safeParse(month)
    if (!parsed.success) {
      return NextResponse.json({ error: "month must look like 2026-11" }, { status: 400 })
    }

    const filename = `payroll-${organization.slug}-${month}.csv`
    return new Response(payrollCsvStream(db, parsed.data), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    })
  } catch (error) {
    return errorResponse(error, "error exporting payroll:")
  }
}

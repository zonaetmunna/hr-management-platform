import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const { db } = await requireRole("OWNER")
    const now = new Date()

    const [totalUsers, totalDepartments, pendingLeaves, payroll] = await Promise.all([
      db.user.count(),
      db.department.count(),
      db.leave.count({ where: { status: { in: ["PENDING", "MANAGER_APPROVED"] } } }),
      db.payslip.aggregate({
        where: { year: now.getFullYear(), month: now.getMonth() + 1 },
        _sum: { netSalary: true },
      }),
    ])

    return NextResponse.json({
      totalUsers,
      totalDepartments,
      pendingLeaves,
      totalPayroll: payroll._sum.netSalary ?? 0,
    })
  } catch (error) {
    return errorResponse(error, "error fetching dashboard stats:")
  }
}

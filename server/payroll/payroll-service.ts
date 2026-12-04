import { getInitials, MONTH_NAMES } from "@/lib/format"
import { HttpError } from "@/lib/http-error"
import type { Tenant } from "@/lib/tenant"
import {
  PAYSLIP_STATUSES,
  type PayrollFilter,
  type PayslipInput,
  type PayslipUpdate,
} from "@/server/payroll/payroll-schema"
import type { Prisma } from "@prisma/client"

export async function listPayroll(tenant: Tenant, filter: PayrollFilter) {
  const currentDate = new Date()
  const {
    userId,
    department,
    month = currentDate.getMonth() + 1,
    year = currentDate.getFullYear(),
    status,
    page = 1,
    limit = 20,
  } = filter

  const where: Prisma.PayslipWhereInput = {}
  if (userId) where.userId = userId
  if (department) where.user = { departmentId: department }
  if (month) where.month = month
  if (year) where.year = year
  if (status) where.status = status

  const total = await tenant.db.payslip.count({ where })

  const payslips = await tenant.db.payslip.findMany({
    where,
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          position: true,
          avatar: true,
          department: { select: { id: true, name: true } },
        },
      },
    },
    orderBy: [{ year: "desc" }, { month: "desc" }],
    skip: (page - 1) * limit,
    take: limit,
  })

  const formatted = payslips.map((payslip) => {
    const monthName = MONTH_NAMES[payslip.month - 1]
    return {
      ...payslip,
      monthName,
      periodLabel: `${monthName} ${payslip.year}`,
      user: { ...payslip.user, initials: getInitials(payslip.user.name) },
    }
  })

  const totalAmount = formatted.reduce((sum, payslip) => sum + payslip.netSalary, 0)

  return {
    payslips: formatted,
    summary: {
      totalAmount,
      averageSalary: formatted.length ? totalAmount / formatted.length : 0,
      employeeCount: formatted.length,
      month,
      year,
    },
    pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
  }
}

export async function createPayslip(tenant: Tenant, input: PayslipInput) {
  const { userId, month, year, basicSalary, allowances, deductions, status } = input

  const user = await tenant.db.user.findUnique({ where: { id: userId } })
  if (!user) throw new HttpError(404, "User not found")

  const existing = await tenant.db.payslip.findFirst({ where: { userId, month, year } })
  if (existing) throw new HttpError(409, "Payslip already exists for this month and year")

  return tenant.db.payslip.create({
    data: {
      organizationId: tenant.organization.id,
      userId,
      month,
      year,
      basicSalary,
      allowances,
      deductions,
      netSalary: basicSalary + allowances - deductions,
      status,
    },
    include: { user: { select: { name: true, email: true, position: true } } },
  })
}

export async function updatePayslip(tenant: Tenant, update: PayslipUpdate) {
  const existing = await tenant.db.payslip.findUnique({ where: { id: update.id } })
  if (!existing) throw new HttpError(404, "Payslip not found")

  const { basicSalary, allowances, deductions, status } = update
  const data: Prisma.PayslipUncheckedUpdateInput = {}
  if (basicSalary !== undefined) data.basicSalary = basicSalary
  if (allowances !== undefined) data.allowances = allowances
  if (deductions !== undefined) data.deductions = deductions

  if (status !== undefined) {
    if (!(PAYSLIP_STATUSES as readonly string[]).includes(status)) {
      throw new HttpError(400, "Invalid status. Must be one of: pending, approved, paid")
    }
    data.status = status
  }

  if (basicSalary !== undefined || allowances !== undefined || deductions !== undefined) {
    data.netSalary =
      (basicSalary !== undefined ? basicSalary : existing.basicSalary) +
      (allowances !== undefined ? allowances : existing.allowances) -
      (deductions !== undefined ? deductions : existing.deductions)
  }

  const payslip = await tenant.db.payslip.update({
    where: { id: update.id },
    data,
    include: { user: { select: { id: true, name: true, email: true, position: true } } },
  })

  let message = "Payslip updated successfully"
  if (status === "approved") message = "Payslip has been approved"
  else if (status === "paid") message = "Payslip has been marked as paid"

  return { payslip, message }
}

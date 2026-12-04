import { csvLine } from "@/lib/csv"
import type { TenantDb } from "@/lib/db"
import * as z from "zod"

const PAGE_SIZE = 500

const HEADER = [
  "employee",
  "email",
  "department",
  "period",
  "basic_salary",
  "allowances",
  "deductions",
  "net_salary",
  "status",
]

export const exportMonthSchema = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/, "use YYYY-MM")
  .transform((value) => {
    const [year, month] = value.split("-").map(Number)
    return { year, month }
  })

export type ExportMonth = z.infer<typeof exportMonthSchema>

function fetchPage(db: TenantDb, { year, month }: ExportMonth, cursor?: string) {
  return db.payslip.findMany({
    where: { year, month },
    include: { user: { select: { name: true, email: true, department: { select: { name: true } } } } },
    orderBy: { id: "asc" },
    take: PAGE_SIZE,
    ...(cursor && { skip: 1, cursor: { id: cursor } }),
  })
}

// Streams one page of payslips at a time so a big org doesn't load every row into memory.
export function payrollCsvStream(db: TenantDb, period: ExportMonth) {
  const encoder = new TextEncoder()
  const periodLabel = `${period.year}-${String(period.month).padStart(2, "0")}`
  let cursor: string | undefined

  return new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(encoder.encode(csvLine(HEADER)))
    },
    async pull(controller) {
      const payslips = await fetchPage(db, period, cursor)
      const lines = payslips.map((p) =>
        csvLine([
          p.user.name,
          p.user.email,
          p.user.department?.name,
          periodLabel,
          p.basicSalary.toFixed(2),
          p.allowances.toFixed(2),
          p.deductions.toFixed(2),
          p.netSalary.toFixed(2),
          p.status,
        ]),
      )
      if (lines.length > 0) controller.enqueue(encoder.encode(lines.join("")))

      if (payslips.length < PAGE_SIZE) {
        controller.close()
      } else {
        cursor = payslips[payslips.length - 1].id
      }
    },
  })
}

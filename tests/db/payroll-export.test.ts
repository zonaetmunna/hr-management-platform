import { tenantDb, withTenantTransaction } from "@/lib/db"
import { prisma } from "@/lib/prisma"
import { exportMonthSchema, payrollCsvStream } from "@/server/payroll/payroll-export"
import { createOrg, resetDatabase, type TestOrg } from "@/tests/db/fixtures"
import { afterAll, beforeEach, describe, expect, it } from "vitest"

const HEADER = "employee,email,department,period,basic_salary,allowances,deductions,net_salary,status"
const NOVEMBER = { year: 2026, month: 11 }

let acme: TestOrg
let globex: TestOrg

async function addPayslip(org: TestOrg, userId: string, month: number, basicSalary: number) {
  await withTenantTransaction(org.organization.id, (tx) =>
    tx.payslip.create({
      data: {
        organizationId: org.organization.id,
        userId,
        year: 2026,
        month,
        basicSalary,
        allowances: 300,
        deductions: 450.5,
        netSalary: basicSalary + 300 - 450.5,
        status: "paid",
      },
    }),
  )
}

async function exportCsv(org: TestOrg, period = NOVEMBER) {
  return new Response(payrollCsvStream(tenantDb(org.organization.id), period)).text()
}

beforeEach(async () => {
  await resetDatabase()
  acme = await createOrg("acme")
  globex = await createOrg("globex")
})

afterAll(() => prisma.$disconnect())

describe("payroll CSV export", () => {
  it("writes a header and one CRLF line per payslip with two-decimal amounts", async () => {
    const department = await tenantDb(acme.organization.id).department.create({
      data: { organizationId: acme.organization.id, name: "Engineering" },
    })
    await prisma.user.update({
      where: { id: acme.users.EMPLOYEE },
      data: { name: "Doe, Jane", departmentId: department.id },
    })
    await addPayslip(acme, acme.users.EMPLOYEE, 11, 4000)

    expect(await exportCsv(acme)).toBe(
      `${HEADER}\r\n"Doe, Jane",employee@acme.test,Engineering,2026-11,4000.00,300.00,450.50,3849.50,paid\r\n`,
    )
  })

  it("includes only the requested month and only the current org", async () => {
    await addPayslip(acme, acme.users.OWNER, 11, 9000)
    await addPayslip(acme, acme.users.OWNER, 10, 9000)
    await addPayslip(globex, globex.users.OWNER, 11, 7000)

    const lines = (await exportCsv(acme)).trimEnd().split("\r\n")
    expect(lines).toHaveLength(2)
    expect(lines[1]).toContain("owner@acme.test,,2026-11,9000.00")
  })

  it("defuses names a spreadsheet would run as a formula", async () => {
    await prisma.user.update({ where: { id: acme.users.OWNER }, data: { name: '=HYPERLINK("x")' } })
    await addPayslip(acme, acme.users.OWNER, 11, 1000)

    const [, row] = (await exportCsv(acme)).split("\r\n")
    expect(row.startsWith(`"'=HYPERLINK(""x"")",`)).toBe(true)
  })

  it("returns just the header for a month with no payslips", async () => {
    expect(await exportCsv(acme)).toBe(`${HEADER}\r\n`)
  })

  it("streams every row when there are more than one page (500)", async () => {
    const orgId = acme.organization.id
    await prisma.user.createMany({
      data: Array.from({ length: 501 }, (_, i) => ({
        id: `bulk-${i}`,
        email: `bulk${i}@acme.test`,
        password: "x",
      })),
    })
    await prisma.membership.createMany({
      data: Array.from({ length: 501 }, (_, i) => ({ organizationId: orgId, userId: `bulk-${i}` })),
    })
    await withTenantTransaction(orgId, (tx) =>
      tx.payslip.createMany({
        data: Array.from({ length: 501 }, (_, i) => ({
          organizationId: orgId,
          userId: `bulk-${i}`,
          ...NOVEMBER,
          basicSalary: 1000,
          allowances: 0,
          deductions: 0,
          netSalary: 1000,
        })),
      }),
    )

    const rows = (await exportCsv(acme)).trimEnd().split("\r\n").slice(1)
    expect(rows).toHaveLength(501)
    expect(new Set(rows).size).toBe(501)
  })
})

describe("export month parameter", () => {
  it("accepts YYYY-MM", () => {
    expect(exportMonthSchema.parse("2026-01")).toEqual({ year: 2026, month: 1 })
  })

  it.each(["2026-13", "2026-1", "11-2026", ""])("rejects %j", (value) => {
    expect(exportMonthSchema.safeParse(value).success).toBe(false)
  })
})

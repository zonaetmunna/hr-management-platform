import { tenantDb, withTenantTransaction } from "@/lib/db"
import { prisma } from "@/lib/prisma"
import { createOrg, resetDatabase, type TestOrg } from "@/tests/db/fixtures"
import { afterAll, beforeEach, describe, expect, it } from "vitest"

let acme: TestOrg
let globex: TestOrg
let globexLeaveId: string

async function addLeave(org: TestOrg, reason: string) {
  return withTenantTransaction(org.organization.id, (tx) =>
    tx.leave.create({
      data: {
        organizationId: org.organization.id,
        userId: org.users.EMPLOYEE,
        type: "Annual Leave",
        startDate: new Date("2026-03-02"),
        endDate: new Date("2026-03-04"),
        reason,
      },
    }),
  )
}

// Runs raw SQL the way a buggy query would: no Prisma filter, only RLS in the way.
function asTenant<T>(organizationId: string | null, work: (tx: typeof prisma) => Promise<T>) {
  return prisma.$transaction(async (tx) => {
    if (organizationId) await tx.$executeRaw`SELECT set_config('app.org_id', ${organizationId}, true)`
    return work(tx as typeof prisma)
  })
}

beforeEach(async () => {
  await resetDatabase()
  acme = await createOrg("acme")
  globex = await createOrg("globex")
  await addLeave(acme, "acme trip")
  globexLeaveId = (await addLeave(globex, "globex trip")).id
})

afterAll(() => prisma.$disconnect())

describe("database role", () => {
  it("connects as a role that cannot bypass row level security", async () => {
    const [role] = await prisma.$queryRaw<{ rolsuper: boolean; rolbypassrls: boolean }[]>`
      SELECT rolsuper, rolbypassrls FROM pg_roles WHERE rolname = current_user`
    expect(role).toEqual({ rolsuper: false, rolbypassrls: false })
  })
})

describe("RLS policies (raw SQL, no Prisma filter)", () => {
  it("returns no tenant rows when app.org_id is not set", async () => {
    const rows = await asTenant(null, (tx) => tx.$queryRaw<unknown[]>`SELECT id FROM "Leave"`)
    expect(rows).toHaveLength(0)
  })

  it("only returns rows of the org in app.org_id", async () => {
    const rows = await asTenant(
      acme.organization.id,
      (tx) => tx.$queryRaw<{ reason: string }[]>`SELECT reason FROM "Leave"`,
    )
    expect(rows.map((r) => r.reason)).toEqual(["acme trip"])
  })

  it("cannot update or delete another org's rows", async () => {
    const updated = await asTenant(
      acme.organization.id,
      (tx) => tx.$executeRaw`UPDATE "Leave" SET reason = 'hacked' WHERE id = ${globexLeaveId}`,
    )
    const deleted = await asTenant(
      acme.organization.id,
      (tx) => tx.$executeRaw`DELETE FROM "Leave" WHERE id = ${globexLeaveId}`,
    )
    expect(updated).toBe(0)
    expect(deleted).toBe(0)

    const stillThere = await asTenant(
      globex.organization.id,
      (tx) => tx.$queryRaw<{ reason: string }[]>`SELECT reason FROM "Leave" WHERE id = ${globexLeaveId}`,
    )
    expect(stillThere).toEqual([{ reason: "globex trip" }])
  })

  it("rejects inserting a row for another org", async () => {
    const insert = asTenant(
      acme.organization.id,
      (tx) =>
        tx.$executeRaw`
        INSERT INTO "Department" (id, "organizationId", name, "updatedAt")
        VALUES ('dept-x', ${globex.organization.id}, 'Planted', now())`,
    )
    await expect(insert).rejects.toThrow(/row-level security/)
  })

  it("rejects moving a row into another org", async () => {
    const acmeDb = tenantDb(acme.organization.id)
    const [leave] = await acmeDb.leave.findMany()
    const move = asTenant(
      acme.organization.id,
      (tx) =>
        tx.$executeRaw`UPDATE "Leave" SET "organizationId" = ${globex.organization.id} WHERE id = ${leave.id}`,
    )
    await expect(move).rejects.toThrow(/row-level security/)
  })
})

describe("tenantDb (Prisma extension + RLS)", () => {
  it("lists only the current org's rows", async () => {
    const leaves = await tenantDb(acme.organization.id).leave.findMany()
    expect(leaves.map((l) => l.reason)).toEqual(["acme trip"])
  })

  it("does not find another org's row by id", async () => {
    const leave = await tenantDb(acme.organization.id).leave.findUnique({ where: { id: globexLeaveId } })
    expect(leave).toBeNull()
  })

  it("cannot update another org's row by id", async () => {
    const update = tenantDb(acme.organization.id).leave.update({
      where: { id: globexLeaveId },
      data: { reason: "hacked" },
    })
    await expect(update).rejects.toThrow()

    const { count } = await tenantDb(acme.organization.id).leave.deleteMany({ where: { id: globexLeaveId } })
    expect(count).toBe(0)
  })

  it("stamps new rows with the current org even if another org is passed", async () => {
    const department = await tenantDb(acme.organization.id).department.create({
      data: { organizationId: globex.organization.id, name: "Sneaky" },
    })
    expect(department.organizationId).toBe(acme.organization.id)
  })

  it("only shows users who are members of the org", async () => {
    const users = await tenantDb(acme.organization.id).user.findMany({ select: { email: true } })
    expect(users.map((u) => u.email).sort()).toEqual([
      "employee@acme.test",
      "hr_admin@acme.test",
      "manager@acme.test",
      "owner@acme.test",
    ])
  })
})

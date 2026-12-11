import { prisma } from "@/lib/prisma"
import { createOrg, resetDatabase, tenantFor, type TestOrg } from "@/tests/db/fixtures"
import { decideLeave, getLeaveHistory, listApprovalQueue, requestLeave } from "@/server/leaves/leave-service"
import { afterAll, beforeEach, describe, expect, it } from "vitest"

let acme: TestOrg
let globex: TestOrg

const REQUEST = {
  type: "Annual Leave",
  startDate: new Date("2026-05-04"),
  endDate: new Date("2026-05-08"),
  reason: "Family trip",
}

function requestAs(org: TestOrg, role: "EMPLOYEE" | "MANAGER" | "HR_ADMIN" = "EMPLOYEE") {
  return requestLeave(tenantFor(org, role), REQUEST)
}

beforeEach(async () => {
  await resetDatabase()
  acme = await createOrg("acme")
  globex = await createOrg("globex")
})

afterAll(() => prisma.$disconnect())

describe("requesting leave", () => {
  it("creates a PENDING request with a first history entry", async () => {
    const leave = await requestAs(acme)
    expect(leave.status).toBe("PENDING")
    expect(leave.organizationId).toBe(acme.organization.id)

    const history = await getLeaveHistory(tenantFor(acme, "EMPLOYEE"), leave.id)
    expect(history.map((h) => [h.fromStatus, h.toStatus])).toEqual([[null, "PENDING"]])
  })
})

describe("approval flow", () => {
  it("goes manager -> HR -> APPROVED and records every step", async () => {
    const leave = await requestAs(acme)
    await decideLeave(tenantFor(acme, "MANAGER"), leave.id, "approve")
    const final = await decideLeave(tenantFor(acme, "HR_ADMIN"), leave.id, "approve", "enjoy")
    expect(final.status).toBe("APPROVED")

    const history = await getLeaveHistory(tenantFor(acme, "OWNER"), leave.id)
    expect(history.map((h) => [h.fromStatus, h.toStatus, h.changedById, h.note])).toEqual([
      [null, "PENDING", acme.users.EMPLOYEE, null],
      ["PENDING", "MANAGER_APPROVED", acme.users.MANAGER, null],
      ["MANAGER_APPROVED", "APPROVED", acme.users.HR_ADMIN, "enjoy"],
    ])
  })

  it("lets the owner act at both steps", async () => {
    const leave = await requestAs(acme)
    await decideLeave(tenantFor(acme, "OWNER"), leave.id, "approve")
    const final = await decideLeave(tenantFor(acme, "OWNER"), leave.id, "approve")
    expect(final.status).toBe("APPROVED")
  })

  it("can be rejected at the manager step and at the HR step", async () => {
    const first = await requestAs(acme)
    const rejected = await decideLeave(tenantFor(acme, "MANAGER"), first.id, "reject", "busy week")
    expect(rejected.status).toBe("REJECTED")

    const second = await requestAs(acme)
    await decideLeave(tenantFor(acme, "MANAGER"), second.id, "approve")
    const rejectedByHr = await decideLeave(tenantFor(acme, "HR_ADMIN"), second.id, "reject")
    expect(rejectedByHr.status).toBe("REJECTED")
  })

  it("does not let HR skip the manager step", async () => {
    const leave = await requestAs(acme)
    await expect(decideLeave(tenantFor(acme, "HR_ADMIN"), leave.id, "approve")).rejects.toMatchObject({
      status: 403,
    })
  })

  it("does not let a manager give the final approval", async () => {
    const leave = await requestAs(acme)
    await decideLeave(tenantFor(acme, "MANAGER"), leave.id, "approve")
    await expect(decideLeave(tenantFor(acme, "MANAGER"), leave.id, "approve")).rejects.toMatchObject({
      status: 403,
    })
  })

  it("does not let anyone decide their own request", async () => {
    const leave = await requestAs(acme, "MANAGER")
    await expect(decideLeave(tenantFor(acme, "MANAGER"), leave.id, "approve")).rejects.toMatchObject({
      status: 403,
    })
  })

  it("refuses decisions on a closed request", async () => {
    const leave = await requestAs(acme)
    await decideLeave(tenantFor(acme, "MANAGER"), leave.id, "reject")
    await expect(decideLeave(tenantFor(acme, "OWNER"), leave.id, "approve")).rejects.toMatchObject({
      status: 409,
    })
  })

  it("lets only one of two simultaneous decisions win", async () => {
    const secondManager = await prisma.user.create({
      data: {
        email: "manager2@acme.test",
        password: "x",
        memberships: { create: { organizationId: acme.organization.id, role: "MANAGER" } },
      },
    })
    const leave = await requestAs(acme)

    const results = await Promise.allSettled([
      decideLeave(tenantFor(acme, "MANAGER"), leave.id, "reject"),
      decideLeave(tenantFor(acme, "MANAGER", secondManager.id), leave.id, "reject"),
    ])
    expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1)
    expect(results.find((r) => r.status === "rejected")).toMatchObject({ reason: { status: 409 } })

    const history = await getLeaveHistory(tenantFor(acme, "OWNER"), leave.id)
    expect(history).toHaveLength(2)
  })

  it("treats another org's request as not found", async () => {
    const leave = await requestAs(acme)
    await expect(decideLeave(tenantFor(globex, "OWNER"), leave.id, "approve")).rejects.toMatchObject({
      status: 404,
    })
  })
})

describe("approval queue and history", () => {
  it("shows managers new requests and HR the manager-approved ones, within the org only", async () => {
    const fresh = await requestAs(acme)
    const halfway = await requestAs(acme)
    await decideLeave(tenantFor(acme, "MANAGER"), halfway.id, "approve")
    await requestAs(globex)

    const managerQueue = await listApprovalQueue(tenantFor(acme, "MANAGER"))
    const hrQueue = await listApprovalQueue(tenantFor(acme, "HR_ADMIN"))
    const ownerQueue = await listApprovalQueue(tenantFor(acme, "OWNER"))

    expect(managerQueue.map((l) => l.id)).toEqual([fresh.id])
    expect(hrQueue.map((l) => l.id)).toEqual([halfway.id])
    expect(ownerQueue.map((l) => l.id).sort()).toEqual([fresh.id, halfway.id].sort())
  })

  it("leaves the caller's own requests out of their queue", async () => {
    await requestAs(acme, "MANAGER")
    expect(await listApprovalQueue(tenantFor(acme, "MANAGER"))).toEqual([])
  })

  it("shows employees the history of their own requests only", async () => {
    const managersLeave = await requestAs(acme, "MANAGER")
    expect(await getLeaveHistory(tenantFor(acme, "EMPLOYEE"), managersLeave.id)).toEqual([])
  })
})

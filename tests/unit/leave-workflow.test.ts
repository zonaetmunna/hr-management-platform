import { HttpError } from "@/lib/http-error"
import type { Role } from "@/lib/roles"
import { nextLeaveStatus } from "@/server/leaves/leave-workflow"
import type { LeaveStatus } from "@prisma/client"
import { describe, expect, it } from "vitest"

function errorStatus(current: LeaveStatus, role: Role) {
  try {
    nextLeaveStatus(current, "approve", role)
  } catch (error) {
    return error instanceof HttpError ? error.status : "not an HttpError"
  }
  return "no error"
}

describe("nextLeaveStatus", () => {
  it.each<[LeaveStatus, Role, LeaveStatus]>([
    ["PENDING", "MANAGER", "MANAGER_APPROVED"],
    ["PENDING", "OWNER", "MANAGER_APPROVED"],
    ["MANAGER_APPROVED", "HR_ADMIN", "APPROVED"],
    ["MANAGER_APPROVED", "OWNER", "APPROVED"],
  ])("%s approved by %s becomes %s", (current, role, expected) => {
    expect(nextLeaveStatus(current, "approve", role)).toBe(expected)
  })

  it.each<[LeaveStatus, Role]>([
    ["PENDING", "MANAGER"],
    ["MANAGER_APPROVED", "HR_ADMIN"],
  ])("%s rejected by %s becomes REJECTED", (current, role) => {
    expect(nextLeaveStatus(current, "reject", role)).toBe("REJECTED")
  })

  it.each<[LeaveStatus, Role]>([
    ["PENDING", "HR_ADMIN"],
    ["PENDING", "EMPLOYEE"],
    ["MANAGER_APPROVED", "MANAGER"],
    ["MANAGER_APPROVED", "EMPLOYEE"],
  ])("refuses %s for %s with 403", (current, role) => {
    expect(errorStatus(current, role)).toBe(403)
  })

  it.each<LeaveStatus>(["APPROVED", "REJECTED"])("treats %s as closed (409)", (current) => {
    expect(errorStatus(current, "OWNER")).toBe(409)
  })
})

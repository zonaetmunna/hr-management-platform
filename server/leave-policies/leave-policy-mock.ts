import { HttpError } from "@/lib/http-error"

// Leave policies have no table yet. The admin screens read this fixed list and
// create, update and delete only echo the request back.

export interface LeavePolicy {
  id: string
  name: string
  daysPerYear: number
  carryOverLimit: number
  minimumTenure: number
  description: string | null
  createdAt: string
  updatedAt: string
}

type PolicyFields = Omit<LeavePolicy, "id" | "createdAt" | "updatedAt">

const SAMPLES: [string, number, number, number, string][] = [
  ["Annual Leave", 24, 5, 0, "Standard annual leave for all employees"],
  ["Sick Leave", 10, 0, 0, "Sick leave with medical certificate required for 3+ consecutive days"],
  ["Parental Leave", 90, 0, 12, "Maternity/Paternity leave for new parents"],
  ["Bereavement Leave", 5, 0, 0, "Leave following the death of an immediate family member"],
  ["Marriage Leave", 5, 0, 6, "Leave for employee's own marriage"],
]

function stamp(id: string, fields: PolicyFields): LeavePolicy {
  const now = new Date().toISOString()
  return { id, ...fields, createdAt: now, updatedAt: now }
}

export function listLeavePolicies() {
  return SAMPLES.map(([name, daysPerYear, carryOverLimit, minimumTenure, description], i) =>
    stamp(String(i + 1), { name, daysPerYear, carryOverLimit, minimumTenure, description }),
  )
}

export function findLeavePolicy(id: string) {
  const policy = listLeavePolicies().find((p) => p.id === id)
  if (!policy) throw new HttpError(404, "Leave policy not found")
  return policy
}

export function buildLeavePolicy(id: string, body: Partial<PolicyFields>) {
  if (!body.name || !body.daysPerYear) throw new HttpError(400, "Name and days per year are required")
  return stamp(id, {
    name: body.name,
    daysPerYear: body.daysPerYear,
    carryOverLimit: body.carryOverLimit || 0,
    minimumTenure: body.minimumTenure || 0,
    description: body.description || null,
  })
}

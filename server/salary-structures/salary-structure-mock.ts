import { HttpError } from "@/lib/http-error"

// Salary structures have no table yet. The admin screens read this fixed list and
// create, update and delete only echo the request back.

export interface SalaryStructure {
  id: string
  name: string
  baseSalary: number
  maxSalary: number
  bonusPercentage: number
  paymentFrequency: string
  allowances: string[]
  departmentId: string
  createdAt: string
  updatedAt: string
}

type StructureFields = Omit<SalaryStructure, "id" | "createdAt" | "updatedAt">

const SAMPLES: StructureFields[] = [
  sample("Junior Engineer", 60000, 90000, 5, ["Transport", "Internet"], "1"),
  sample("Senior Engineer", 90000, 150000, 10, ["Transport", "Internet", "Housing"], "1"),
  sample("Marketing Executive", 55000, 85000, 8, ["Transport", "Phone"], "2"),
  sample("Sales Representative", 50000, 100000, 15, ["Transport", "Phone"], "3"),
  sample("Finance Manager", 100000, 180000, 12, ["Transport", "Housing", "Entertainment"], "4"),
]

function sample(
  name: string,
  baseSalary: number,
  maxSalary: number,
  bonusPercentage: number,
  allowances: string[],
  departmentId: string,
): StructureFields {
  return {
    name,
    baseSalary,
    maxSalary,
    bonusPercentage,
    paymentFrequency: "monthly",
    allowances,
    departmentId,
  }
}

function stamp(id: string, fields: StructureFields): SalaryStructure {
  const now = new Date().toISOString()
  return { id, ...fields, createdAt: now, updatedAt: now }
}

export function listSalaryStructures() {
  return SAMPLES.map((fields, i) => stamp(String(i + 1), fields))
}

export function findSalaryStructure(id: string) {
  const structure = listSalaryStructures().find((s) => s.id === id)
  if (!structure) throw new HttpError(404, "Salary structure not found")
  return structure
}

export function buildSalaryStructure(id: string, body: Partial<StructureFields>) {
  if (!body.name || !body.baseSalary || !body.departmentId) {
    throw new HttpError(400, "Name, base salary, and department ID are required")
  }
  return stamp(id, {
    name: body.name,
    baseSalary: body.baseSalary,
    maxSalary: body.maxSalary || body.baseSalary,
    bonusPercentage: body.bonusPercentage || 0,
    paymentFrequency: body.paymentFrequency || "monthly",
    allowances: body.allowances || [],
    departmentId: body.departmentId,
  })
}

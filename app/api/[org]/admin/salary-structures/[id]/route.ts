/* eslint-disable @typescript-eslint/no-unused-vars */
import { errorResponse } from "@/lib/api-error";
import { requireRole } from "@/lib/tenant";
import { NextResponse } from "next/server";

// Mock data - this would come from a database in a real implementation
const salaryStructures = [
  {
    id: "1",
    name: "Junior Engineer",
    baseSalary: 60000,
    maxSalary: 90000,
    bonusPercentage: 5,
    paymentFrequency: "monthly",
    allowances: ["Transport", "Internet"],
    departmentId: "1", // Engineering
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "2",
    name: "Senior Engineer",
    baseSalary: 90000,
    maxSalary: 150000,
    bonusPercentage: 10,
    paymentFrequency: "monthly",
    allowances: ["Transport", "Internet", "Housing"],
    departmentId: "1", // Engineering
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "3",
    name: "Marketing Executive",
    baseSalary: 55000,
    maxSalary: 85000,
    bonusPercentage: 8,
    paymentFrequency: "monthly",
    allowances: ["Transport", "Phone"],
    departmentId: "2", // Marketing
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "4",
    name: "Sales Representative",
    baseSalary: 50000,
    maxSalary: 100000,
    bonusPercentage: 15,
    paymentFrequency: "monthly",
    allowances: ["Transport", "Phone"],
    departmentId: "3", // Sales
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "5",
    name: "Finance Manager",
    baseSalary: 100000,
    maxSalary: 180000,
    bonusPercentage: 12,
    paymentFrequency: "monthly",
    allowances: ["Transport", "Housing", "Entertainment"],
    departmentId: "4", // Finance
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

/**
 * GET /api/admin/salary-structures/[id]
 * 
 * Returns a specific salary structure by ID.
 * Requires admin or HR authentication.
 */
export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireRole("OWNER", "HR_ADMIN");

    // For real implementation, fetch from database
    // For now, find in mock data
    const salaryStructure = salaryStructures.find(structure => structure.id === params.id)

    if (!salaryStructure) {
      return NextResponse.json({ error: "Salary structure not found" }, { status: 404 })
    }

    return NextResponse.json(salaryStructure)
  } catch (error) {
    return errorResponse(error, "Error fetching salary structure:")
  }
}

/**
 * PUT /api/admin/salary-structures/[id]
 * 
 * Updates a salary structure.
 * Requires admin authentication.
 */
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireRole("OWNER")

    const body = await request.json()
    const { name, baseSalary, maxSalary, bonusPercentage, paymentFrequency, allowances, departmentId } = body

    if (!name || !baseSalary || !departmentId) {
      return NextResponse.json(
        { error: "Name, base salary, and department ID are required" },
        { status: 400 }
      )
    }

    // For real implementation, update in database
    // For now, just return mock updated data
    const updatedSalaryStructure = {
      id: params.id,
      name,
      baseSalary,
      maxSalary: maxSalary || baseSalary,
      bonusPercentage: bonusPercentage || 0,
      paymentFrequency: paymentFrequency || "monthly",
      allowances: allowances || [],
      departmentId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({
      salaryStructure: updatedSalaryStructure,
      message: "Salary structure updated successfully"
    })
  } catch (error) {
    return errorResponse(error, "Error updating salary structure:")
  }
}

/**
 * DELETE /api/admin/salary-structures/[id]
 * 
 * Deletes a salary structure.
 * Requires admin authentication.
 */
export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireRole("OWNER")

    // For real implementation, delete from database
    // For now, just return success message

    return NextResponse.json({ message: "Salary structure deleted successfully" })
  } catch (error) {
    return errorResponse(error, "Error deleting salary structure:")
  }
} 
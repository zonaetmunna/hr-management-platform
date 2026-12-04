/* eslint-disable @typescript-eslint/no-explicit-any */
import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { NextResponse } from "next/server"

/**
 * GET /api/admin/departments
 * 
 * Returns all departments.
 * Requires admin authentication.
 */
export async function GET() {
  try {
    const { db } = await requireRole("OWNER", "HR_ADMIN")

    // Get all departments
    const departments = await db.department.findMany({
      include: {
        _count: {
          select: {
            users: true
          }
        }
      }
    })

    // Map departments to add employee count
    const departmentsWithEmployeeCount = departments.map((dept: { id: any; name: any; description: any; _count: { users: any } }) => ({
      id: dept.id,
      name: dept.name,
      description: dept.description,
      employeeCount: dept._count.users
    }))
    
    return NextResponse.json(departmentsWithEmployeeCount)
  } catch (error) {
    return errorResponse(error, "Error fetching departments:")
  }
}

/**
 * POST /api/admin/departments
 * 
 * Creates a new department.
 * Requires admin authentication.
 */
export async function POST(request: Request) {
  try {
    const { db, organization } = await requireRole("OWNER")

    const body = await request.json()
    const { name, description } = body

    if (!name) {
      return NextResponse.json(
        { error: "Department name is required" },
        { status: 400 }
      )
    }

    // Check if department with the same name already exists
    const existingDepartment = await db.department.findFirst({
      where: { name }
    })

    if (existingDepartment) {
      return NextResponse.json(
        { error: "Department with this name already exists" },
        { status: 400 }
      )
    }

    // Create the department
    const department = await db.department.create({
      data: {
        organizationId: organization.id,
        name,
        description: description || null
      }
    })
    
    return NextResponse.json(
      { department, message: "Department created successfully" },
      { status: 201 }
    )
  } catch (error) {
    return errorResponse(error, "Error creating department:")
  }
} 
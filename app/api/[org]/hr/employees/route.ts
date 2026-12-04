import { errorResponse } from "@/lib/api-error"
import { ROLES } from "@/lib/roles"
import { requireRole } from "@/lib/tenant"
import { createMemberSchema } from "@/server/members/member-schema"
import { createMember } from "@/server/members/member-service"
import { NextResponse } from "next/server"
import * as z from "zod"

// Employee filter schema
const employeeFilterSchema = z.object({
  department: z.string().optional(),
  role: z.enum(ROLES).optional(),
  search: z.string().optional(),
  page: z.string().transform(val => parseInt(val, 10)).optional(),
  limit: z.string().transform(val => parseInt(val, 10)).optional(),
})

/**
 * GET /api/hr/employees
 * 
 * Fetches all employees with filtering options.
 * Requires HR or admin authentication.
 * 
 * @returns {Promise<NextResponse>} List of employees
 */
export async function GET(request: Request) {
  try {
    const { db, organization } = await requireRole("OWNER", "HR_ADMIN")

    // Parse URL and query parameters
    const url = new URL(request.url)
    const searchParams = Object.fromEntries(url.searchParams.entries())
    
    // Default values
    const defaultPage = 1
    const defaultLimit = 10
    
    // Validate query parameters
    const validationResult = employeeFilterSchema.safeParse(searchParams)
    
    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Invalid query parameters", details: validationResult.error.errors },
        { status: 400 }
      )
    }
    
    // Extract parameters
    const { department, role, search, page = defaultPage, limit = defaultLimit } = validationResult.data
    
    // Build the where clause for filtering
    const where: any = {} 
    
    if (department) {
      where.departmentId = department
    }
    
    if (role) {
      where.memberships = { some: { organizationId: organization.id, role } }
    }
    
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { position: { contains: search, mode: 'insensitive' } }
      ]
    }
    
    // Get total count for pagination
    const totalEmployees = await db.user.count({ where })
    
    // Calculate pagination values
    const skip = (page - 1) * limit
    const totalPages = Math.ceil(totalEmployees / limit)
    
    // Fetch employees
    const employees = await db.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
        position: true,
        avatar: true,
        createdAt: true,
        memberships: {
          where: { organizationId: organization.id },
          select: { role: true }
        },
        department: {
          select: {
            id: true,
            name: true
          }
        }
      },
      orderBy: {
        name: 'asc'
      },
      skip,
      take: limit
    })
    
    // Add employee initials for avatar fallback
    const employeesWithInitials = employees.map((employee) => {
      const initials = employee.name
        ? employee.name
            .split(' ')
            .map((part: string) => part.charAt(0).toUpperCase())
            .slice(0, 2)
            .join('')
        : ''
      
      const { memberships, ...rest } = employee
      return {
        ...rest,
        role: memberships[0]?.role,
        initials
      }
    })
    
    // Construct response with pagination data
    const response = {
      employees: employeesWithInitials,
      pagination: {
        total: totalEmployees,
        page,
        limit,
        totalPages
      }
    }
    
    return NextResponse.json(response)
  } catch (error) {
    return errorResponse(error, "Error fetching employees:")
  }
}

export async function POST(request: Request) {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN")
    const parsed = createMemberSchema.safeParse(await request.json())

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid employee data", details: parsed.error.errors },
        { status: 400 }
      )
    }

    // HR can add people but can't hand out the owner role.
    if (parsed.data.role === "OWNER" && tenant.role !== "OWNER") {
      return NextResponse.json({ error: "Only owners can add owners" }, { status: 403 })
    }

    const employee = await createMember(tenant, parsed.data)
    return NextResponse.json({ employee, message: "Employee created successfully" }, { status: 201 })
  } catch (error) {
    return errorResponse(error, "Error creating employee:")
  }
}

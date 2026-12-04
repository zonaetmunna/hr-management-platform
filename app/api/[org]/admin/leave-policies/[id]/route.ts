// @ts-nocheck
/* eslint-disable @typescript-eslint/no-unused-vars */
import { errorResponse } from "@/lib/api-error";
import { requireRole } from "@/lib/tenant";
import { NextRequest, NextResponse } from "next/server";

// Mock data - this would come from a database in a real implementation
const leavePolicies = [
  {
    id: "1",
    name: "Annual Leave",
    daysPerYear: 24,
    carryOverLimit: 5,
    minimumTenure: 0,
    description: "Standard annual leave for all employees",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "2",
    name: "Sick Leave",
    daysPerYear: 10,
    carryOverLimit: 0,
    minimumTenure: 0,
    description: "Sick leave with medical certificate required for 3+ consecutive days",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "3",
    name: "Parental Leave",
    daysPerYear: 90,
    carryOverLimit: 0,
    minimumTenure: 12,
    description: "Maternity/Paternity leave for new parents",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "4",
    name: "Bereavement Leave",
    daysPerYear: 5,
    carryOverLimit: 0,
    minimumTenure: 0,
    description: "Leave following the death of an immediate family member",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "5",
    name: "Marriage Leave",
    daysPerYear: 5,
    carryOverLimit: 0,
    minimumTenure: 6,
    description: "Leave for employee's own marriage",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

type Params = {
  params: {
    id: string;
  };
};

/**
 * GET /api/admin/leave-policies/[id]
 * 
 * Returns a specific leave policy by ID.
 * Requires admin or HR authentication.
 */
export async function GET(
  request: NextRequest,
  { params }: Params
) {
  try {
    await requireRole("OWNER", "HR_ADMIN");

    // For real implementation, fetch from database
    // For now, find in mock data
    const leavePolicy = leavePolicies.find(policy => policy.id === params.id)

    if (!leavePolicy) {
      return NextResponse.json({ error: "Leave policy not found" }, { status: 404 })
    }

    return NextResponse.json(leavePolicy)
  } catch (error) {
    return errorResponse(error, "Error fetching leave policy:")
  }
}

/**
 * PUT /api/admin/leave-policies/[id]
 * 
 * Updates a leave policy.
 * Requires admin authentication.
 */
export async function PUT(
  request: NextRequest,
  { params }: Params
) {
  try {
    await requireRole("OWNER")

    const body = await request.json()
    const { name, daysPerYear, carryOverLimit, minimumTenure, description } = body

    if (!name || !daysPerYear) {
      return NextResponse.json(
        { error: "Name and days per year are required" },
        { status: 400 }
      )
    }

    // For real implementation, update in database
    // For now, just return mock updated data
    const updatedLeavePolicy = {
      id: params.id,
      name,
      daysPerYear,
      carryOverLimit: carryOverLimit || 0,
      minimumTenure: minimumTenure || 0,
      description: description || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({
      leavePolicy: updatedLeavePolicy,
      message: "Leave policy updated successfully"
    })
  } catch (error) {
    return errorResponse(error, "Error updating leave policy:")
  }
}

/**
 * DELETE /api/admin/leave-policies/[id]
 * 
 * Deletes a leave policy.
 * Requires admin authentication.
 */
export async function DELETE(
  request: NextRequest,
  { params }: Params
) {
  try {
    await requireRole("OWNER")

    // For real implementation, delete from database
    // For now, just return success message

    return NextResponse.json({ message: "Leave policy deleted successfully" })
  } catch (error) {
    return errorResponse(error, "Error deleting leave policy:")
  }
} 
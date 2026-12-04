import { errorResponse } from "@/lib/api-error"
import { getTenant } from "@/lib/tenant"
import { createGoal, deleteGoal, listGoals, updateGoal } from "@/server/goals/goal-service"
import { findCurrentUser } from "@/server/users/current-user"
import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const tenant = await getTenant()
    const user = await findCurrentUser(tenant)
    const { searchParams } = new URL(request.url)

    return NextResponse.json(await listGoals(tenant, user, {
      category: searchParams.get("category"),
      status: searchParams.get("status"),
      targetUserId: searchParams.get("userId"),
    }))
  } catch (error) {
    return errorResponse(error, "Error fetching goals:")
  }
}

export async function POST(request: NextRequest) {
  try {
    const tenant = await getTenant()
    const user = await findCurrentUser(tenant)
    const data = await request.json()

    if (!data.title || !data.description || !data.category) {
      return NextResponse.json(
        { error: "Missing required fields: title, description, category" },
        { status: 400 }
      )
    }

    return NextResponse.json(await createGoal(tenant, user, data), { status: 201 })
  } catch (error) {
    return errorResponse(error, "Error creating goal:")
  }
}

export async function PUT(request: NextRequest) {
  try {
    const tenant = await getTenant()
    const user = await findCurrentUser(tenant)
    const data = await request.json()

    if (!data.id) {
      return NextResponse.json({ error: "Goal ID is required" }, { status: 400 })
    }

    return NextResponse.json(await updateGoal(tenant, user, data))
  } catch (error) {
    return errorResponse(error, "Error updating goal:")
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const tenant = await getTenant()
    const user = await findCurrentUser(tenant)
    const goalId = new URL(request.url).searchParams.get("id")

    if (!goalId) {
      return NextResponse.json({ error: "Goal ID is required" }, { status: 400 })
    }

    await deleteGoal(tenant, user, goalId)
    return NextResponse.json({ message: "Goal deleted successfully" }, { status: 200 })
  } catch (error) {
    return errorResponse(error, "Error deleting goal:")
  }
}

/* eslint-disable @typescript-eslint/no-explicit-any */
import { HttpError } from "@/lib/http-error"
import type { Tenant } from "@/lib/tenant"
import type { User } from "@prisma/client"

export type GoalFilter = {
  category: string | null
  status: string | null
  targetUserId: string | null
}

// Managers can act on goals of people in their own department.
async function isInTeam({ db }: Tenant, manager: User, memberId: string) {
  const teamMembers = await db.user.findMany({
    where: { departmentId: manager.departmentId },
    select: { id: true },
  })
  return teamMembers.map((member: { id: string }) => member.id).includes(memberId)
}

async function assertCanChangeGoal(tenant: Tenant, user: User, goalUserId: string, action: string) {
  const { role } = tenant
  if (goalUserId === user.id || role === "OWNER" || role === "HR_ADMIN") return
  if (role === "MANAGER" && await isInTeam(tenant, user, goalUserId)) return
  throw new HttpError(403, `You do not have permission to ${action} this goal`)
}

export async function listGoals(tenant: Tenant, user: User, filter: GoalFilter) {
  const { role } = tenant
  const { category, status, targetUserId } = filter
  const whereCondition: any = {}

  if (targetUserId && (role === "OWNER" || role === "HR_ADMIN" || role === "MANAGER")) {
    if (role === "MANAGER" && !await isInTeam(tenant, user, targetUserId)) {
      throw new HttpError(403, "You do not have permission to view this user's goals")
    }
    whereCondition.userId = targetUserId
  } else {
    whereCondition.userId = user.id
  }
  if (category) whereCondition.category = category
  if (status) whereCondition.status = status

  const goals = await tenant.db.goal.findMany({
    where: whereCondition,
    orderBy: { createdAt: "desc" },
  })

  // Stats are only shown for your own goals.
  if (targetUserId && targetUserId !== user.id) return { goals }

  const totalGoals = goals.length
  const completedGoals = goals.filter((goal: any) => goal.status === "Completed").length
  const inProgressGoals = goals.filter((goal: any) => goal.status === "In Progress").length
  const overallProgress = totalGoals > 0
    ? Math.round(goals.reduce((acc: number, goal: any) => acc + goal.progress, 0) / totalGoals)
    : 0

  return { goals, stats: { totalGoals, completedGoals, inProgressGoals, overallProgress } }
}

export async function createGoal(tenant: Tenant, user: User, data: any) {
  const { role } = tenant
  let targetUserId = user.id

  if (data.userId && (role === "OWNER" || role === "HR_ADMIN" || role === "MANAGER")) {
    if (role === "MANAGER" && !await isInTeam(tenant, user, data.userId)) {
      throw new HttpError(403, "You do not have permission to create goals for this user")
    }
    targetUserId = data.userId
  }

  return tenant.db.goal.create({
    data: {
      organizationId: tenant.organization.id,
      title: data.title,
      description: data.description,
      category: data.category,
      target: data.target || null,
      progress: data.progress || 0,
      status: data.status || "In Progress",
      userId: targetUserId,
    },
  })
}

export async function updateGoal(tenant: Tenant, user: User, data: any) {
  const existingGoal = await tenant.db.goal.findUnique({ where: { id: data.id } })
  if (!existingGoal) throw new HttpError(404, "Goal not found")

  await assertCanChangeGoal(tenant, user, existingGoal.userId, "update")

  return tenant.db.goal.update({
    where: { id: data.id },
    data: {
      title: data.title !== undefined ? data.title : existingGoal.title,
      description: data.description !== undefined ? data.description : existingGoal.description,
      category: data.category !== undefined ? data.category : existingGoal.category,
      target: data.target !== undefined ? data.target : existingGoal.target,
      progress: data.progress !== undefined ? data.progress : existingGoal.progress,
      status: data.status !== undefined ? data.status : existingGoal.status,
    },
  })
}

export async function deleteGoal(tenant: Tenant, user: User, goalId: string) {
  const goal = await tenant.db.goal.findUnique({ where: { id: goalId } })
  if (!goal) throw new HttpError(404, "Goal not found")

  await assertCanChangeGoal(tenant, user, goal.userId, "delete")

  await tenant.db.goal.delete({ where: { id: goalId } })
}

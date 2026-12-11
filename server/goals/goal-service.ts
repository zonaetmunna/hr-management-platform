import { HttpError } from "@/lib/http-error"
import type { Tenant } from "@/lib/tenant"
import type { Prisma, User } from "@prisma/client"

export type GoalInput = {
  id?: string
  userId?: string
  title?: string
  description?: string
  category?: string
  target?: string | null
  progress?: number
  status?: string
}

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
  if (role === "MANAGER" && (await isInTeam(tenant, user, goalUserId))) return
  throw new HttpError(403, `You do not have permission to ${action} this goal`)
}

export async function listGoals(tenant: Tenant, user: User, filter: GoalFilter) {
  const { role } = tenant
  const { category, status, targetUserId } = filter
  const whereCondition: Prisma.GoalWhereInput = {}

  if (targetUserId && (role === "OWNER" || role === "HR_ADMIN" || role === "MANAGER")) {
    if (role === "MANAGER" && !(await isInTeam(tenant, user, targetUserId))) {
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
  const completedGoals = goals.filter((goal) => goal.status === "Completed").length
  const inProgressGoals = goals.filter((goal) => goal.status === "In Progress").length
  const overallProgress =
    totalGoals > 0 ? Math.round(goals.reduce((acc, goal) => acc + goal.progress, 0) / totalGoals) : 0

  return { goals, stats: { totalGoals, completedGoals, inProgressGoals, overallProgress } }
}

export async function createGoal(tenant: Tenant, user: User, data: GoalInput) {
  if (!data.title || !data.description || !data.category) {
    throw new HttpError(400, "Title, description and category are required")
  }
  const { role } = tenant
  let targetUserId = user.id

  if (data.userId && (role === "OWNER" || role === "HR_ADMIN" || role === "MANAGER")) {
    if (role === "MANAGER" && !(await isInTeam(tenant, user, data.userId))) {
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

export async function updateGoal(tenant: Tenant, user: User, data: GoalInput & { id: string }) {
  const existingGoal = await tenant.db.goal.findUnique({ where: { id: data.id } })
  if (!existingGoal) throw new HttpError(404, "Goal not found")

  await assertCanChangeGoal(tenant, user, existingGoal.userId, "update")

  return tenant.db.goal.update({
    where: { id: data.id },
    data: {
      title: data.title ?? existingGoal.title,
      description: data.description ?? existingGoal.description,
      category: data.category ?? existingGoal.category,
      target: data.target ?? existingGoal.target,
      progress: data.progress ?? existingGoal.progress,
      status: data.status ?? existingGoal.status,
    },
  })
}

export async function deleteGoal(tenant: Tenant, user: User, goalId: string) {
  const goal = await tenant.db.goal.findUnique({ where: { id: goalId } })
  if (!goal) throw new HttpError(404, "Goal not found")

  await assertCanChangeGoal(tenant, user, goal.userId, "delete")

  await tenant.db.goal.delete({ where: { id: goalId } })
}

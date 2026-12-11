import { Prisma } from "@prisma/client"
import { prisma } from "@/lib/prisma"

// Models that carry an organizationId column. All of them except Invite also
// have an RLS policy; invites are looked up by token before the org is known.
const TENANT_MODELS = new Set<string>([
  "Invite",
  "Department",
  "Leave",
  "LeaveStatusChange",
  "Attendance",
  "Document",
  "Payslip",
  "Goal",
  "Feedback",
  "Announcement",
  "SupportTicket",
  "TicketMessage",
  "PerformanceMetric",
  "Project",
])

const WHERE_OPERATIONS = new Set([
  "findFirst",
  "findFirstOrThrow",
  "findMany",
  "findUnique",
  "findUniqueOrThrow",
  "count",
  "aggregate",
  "groupBy",
  "update",
  "updateMany",
  "delete",
  "deleteMany",
  "upsert",
])

type Row = Record<string, unknown>

interface QueryArgs {
  where?: Row
  data?: Row | Row[]
  create?: Row
  [key: string]: unknown
}

function scopeArgs(organizationId: string, model: string, operation: string, args: QueryArgs) {
  const scoped: QueryArgs = { ...args }

  if (model === "User") {
    // Users are global accounts; inside a tenant only members of the org are visible.
    // AND keeps any membership filter the caller already passed.
    if (WHERE_OPERATIONS.has(operation)) {
      const and = args.where?.AND ? [args.where.AND].flat() : []
      scoped.where = { ...args.where, AND: [...and, { memberships: { some: { organizationId } } }] }
    }
    return scoped
  }

  if (!TENANT_MODELS.has(model)) return scoped

  if (WHERE_OPERATIONS.has(operation)) {
    scoped.where = { ...args.where, organizationId }
  }
  if (operation === "create") {
    scoped.data = { ...(args.data as Row), organizationId }
  }
  if (operation === "createMany" && args.data) {
    const rows = Array.isArray(args.data) ? args.data : [args.data]
    scoped.data = rows.map((row) => ({ ...row, organizationId }))
  }
  if (operation === "upsert") {
    scoped.create = { ...args.create, organizationId }
  }
  return scoped
}

function setOrgId(client: Prisma.TransactionClient | typeof prisma, organizationId: string) {
  return client.$executeRaw`SELECT set_config('app.org_id', ${organizationId}, true)`
}

// Prisma client for one organization. Every query gets the organizationId filter
// and runs in a short transaction that sets app.org_id for the RLS policies.
export function tenantDb(organizationId: string) {
  return prisma.$extends({
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }) {
          const scoped = scopeArgs(organizationId, model, operation, args as QueryArgs)
          const [, result] = await prisma.$transaction([
            setOrgId(prisma, organizationId),
            query(scoped as typeof args),
          ])
          return result
        },
      },
    },
  })
}

export type TenantDb = ReturnType<typeof tenantDb>

// For multi-step writes that must commit together. The extension can't be used
// inside an interactive transaction, so callers pass organizationId themselves;
// RLS still rejects rows for any other org.
export function withTenantTransaction<T>(
  organizationId: string,
  work: (tx: Prisma.TransactionClient) => Promise<T>,
) {
  return prisma.$transaction(async (tx) => {
    await setOrgId(tx, organizationId)
    return work(tx)
  })
}

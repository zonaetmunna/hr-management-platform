import { LeaveStatus, Prisma, PrismaClient, Role } from "@prisma/client"
import { hash } from "bcryptjs"

const prisma = new PrismaClient()

const PASSWORD = "password123"
const DAY_MS = 86_400_000

type Person = { key: string; name: string; role: Role; position: string; department: string }

const ORGS = [
  { slug: "acme", name: "Acme Inc" },
  { slug: "globex", name: "Globex Corp" },
]

const PEOPLE: Person[] = [
  { key: "owner", name: "Olivia Owner", role: "OWNER", position: "CEO", department: "Operations" },
  { key: "hr", name: "Hana Rahman", role: "HR_ADMIN", position: "HR Lead", department: "HR" },
  {
    key: "manager",
    name: "Marco Diaz",
    role: "MANAGER",
    position: "Engineering Manager",
    department: "Engineering",
  },
  {
    key: "employee",
    name: "Emma Stone",
    role: "EMPLOYEE",
    position: "Software Engineer",
    department: "Engineering",
  },
]

// One request at each step of the approval flow.
const LEAVES: { status: LeaveStatus; startInDays: number; reason: string }[] = [
  { status: "PENDING", startInDays: 14, reason: "Family trip" },
  { status: "MANAGER_APPROVED", startInDays: 30, reason: "Conference" },
  { status: "APPROVED", startInDays: -20, reason: "Moving house" },
]

async function createUsers(organizationId: string, slug: string, orgName: string) {
  const password = await hash(PASSWORD, 10)
  const ids: Record<string, string> = {}

  for (const person of PEOPLE) {
    const email = `${person.key}@${slug}.test`
    const name = `${person.name} (${orgName})`
    const user = await prisma.user.upsert({
      where: { email },
      update: {},
      create: { name, email, password, position: person.position },
    })
    await prisma.membership.create({ data: { organizationId, userId: user.id, role: person.role } })
    ids[person.key] = user.id
  }
  return ids
}

async function seedLeaves(
  tx: Prisma.TransactionClient,
  organizationId: string,
  users: Record<string, string>,
) {
  for (const leave of LEAVES) {
    const start = new Date(Date.now() + leave.startInDays * DAY_MS)
    const created = await tx.leave.create({
      data: {
        organizationId,
        userId: users.employee,
        type: "Annual Leave",
        startDate: start,
        endDate: new Date(start.getTime() + 2 * DAY_MS),
        reason: leave.reason,
        status: leave.status,
      },
    })
    const steps: [LeaveStatus | null, LeaveStatus, string][] = [[null, "PENDING", users.employee]]
    if (leave.status !== "PENDING") steps.push(["PENDING", "MANAGER_APPROVED", users.manager])
    if (leave.status === "APPROVED") steps.push(["MANAGER_APPROVED", "APPROVED", users.hr])

    for (const [fromStatus, toStatus, changedById] of steps) {
      await tx.leaveStatusChange.create({
        data: { organizationId, leaveId: created.id, fromStatus, toStatus, changedById },
      })
    }
  }
}

async function seedPayslips(
  tx: Prisma.TransactionClient,
  organizationId: string,
  users: Record<string, string>,
) {
  const lastMonth = new Date()
  lastMonth.setDate(1)
  lastMonth.setMonth(lastMonth.getMonth() - 1)

  for (const [i, userId] of Object.values(users).entries()) {
    const basicSalary = 4000 + i * 1500
    await tx.payslip.create({
      data: {
        organizationId,
        userId,
        year: lastMonth.getFullYear(),
        month: lastMonth.getMonth() + 1,
        basicSalary,
        allowances: 300,
        deductions: 450,
        netSalary: basicSalary + 300 - 450,
        status: "paid",
      },
    })
  }
}

// Tenant tables have FORCE ROW LEVEL SECURITY, so even the seed has to set app.org_id.
async function seedTenantData(
  tx: Prisma.TransactionClient,
  organizationId: string,
  users: Record<string, string>,
) {
  await tx.$executeRaw`SELECT set_config('app.org_id', ${organizationId}, true)`

  for (const name of ["Engineering", "HR", "Operations"]) {
    const department = await tx.department.create({ data: { organizationId, name } })
    const members = PEOPLE.filter((p) => p.department === name).map((p) => users[p.key])
    await tx.user.updateMany({ where: { id: { in: members } }, data: { departmentId: department.id } })
  }

  await seedLeaves(tx, organizationId, users)
  await seedPayslips(tx, organizationId, users)

  await tx.announcement.create({
    data: {
      organizationId,
      title: "Welcome to the new HR portal",
      content: "Leave requests now go to your manager first, then HR.",
      author: "HR team",
      category: "General",
      userId: users.hr,
    },
  })
}

async function main() {
  for (const { slug, name } of ORGS) {
    if (await prisma.organization.findUnique({ where: { slug } })) {
      console.log(`"${slug}" already exists, skipping`)
      continue
    }
    const organization = await prisma.organization.create({ data: { name, slug } })
    const users = await createUsers(organization.id, slug, name)
    await prisma.$transaction((tx) => seedTenantData(tx, organization.id, users))
    console.log(
      `seeded "${slug}": sign in as owner@${slug}.test (or hr@, manager@, employee@), password ${PASSWORD}`,
    )
  }
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())

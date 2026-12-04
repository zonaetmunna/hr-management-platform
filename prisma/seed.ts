import { LeaveStatus, Prisma, PrismaClient, Role } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

const PASSWORD = 'password123';

const PEOPLE: { key: string; name: string; email: string; role: Role; position: string; department: string }[] = [
  { key: 'owner', name: 'Olivia Owner', email: 'owner@acme.test', role: 'OWNER', position: 'CEO', department: 'Operations' },
  { key: 'hr', name: 'Hana Rahman', email: 'hr@acme.test', role: 'HR_ADMIN', position: 'HR Lead', department: 'HR' },
  { key: 'manager', name: 'Marco Diaz', email: 'manager@acme.test', role: 'MANAGER', position: 'Engineering Manager', department: 'Engineering' },
  { key: 'employee', name: 'Emma Stone', email: 'employee@acme.test', role: 'EMPLOYEE', position: 'Software Engineer', department: 'Engineering' },
];

async function createUsers(organizationId: string) {
  const password = await hash(PASSWORD, 10);
  const ids: Record<string, string> = {};

  for (const person of PEOPLE) {
    const user = await prisma.user.upsert({
      where: { email: person.email },
      update: {},
      create: { name: person.name, email: person.email, password, position: person.position },
    });
    await prisma.membership.upsert({
      where: { organizationId_userId: { organizationId, userId: user.id } },
      update: { role: person.role },
      create: { organizationId, userId: user.id, role: person.role },
    });
    ids[person.key] = user.id;
  }
  return ids;
}

// Tenant tables have FORCE ROW LEVEL SECURITY, so even the seed has to set app.org_id.
async function seedTenantData(tx: Prisma.TransactionClient, organizationId: string, users: Record<string, string>) {
  await tx.$executeRaw`SELECT set_config('app.org_id', ${organizationId}, true)`;

  for (const name of ['Engineering', 'HR', 'Operations']) {
    const department = await tx.department.upsert({
      where: { organizationId_name: { organizationId, name } },
      update: {},
      create: { organizationId, name },
    });
    const members = PEOPLE.filter((p) => p.department === name).map((p) => users[p.key]);
    await tx.user.updateMany({ where: { id: { in: members } }, data: { departmentId: department.id } });
  }

  // One request at each step of the approval flow.
  const leaves: { status: LeaveStatus; startInDays: number; reason: string }[] = [
    { status: 'PENDING', startInDays: 14, reason: 'Family trip' },
    { status: 'MANAGER_APPROVED', startInDays: 30, reason: 'Conference' },
    { status: 'APPROVED', startInDays: -20, reason: 'Moving house' },
  ];
  for (const leave of leaves) {
    const start = new Date(Date.now() + leave.startInDays * 86_400_000);
    const created = await tx.leave.create({
      data: {
        organizationId,
        userId: users.employee,
        type: 'Annual Leave',
        startDate: start,
        endDate: new Date(start.getTime() + 2 * 86_400_000),
        reason: leave.reason,
        status: leave.status,
      },
    });
    await tx.leaveStatusChange.create({
      data: { organizationId, leaveId: created.id, toStatus: 'PENDING', changedById: users.employee },
    });
    if (leave.status !== 'PENDING') {
      await tx.leaveStatusChange.create({
        data: { organizationId, leaveId: created.id, fromStatus: 'PENDING', toStatus: 'MANAGER_APPROVED', changedById: users.manager },
      });
    }
    if (leave.status === 'APPROVED') {
      await tx.leaveStatusChange.create({
        data: { organizationId, leaveId: created.id, fromStatus: 'MANAGER_APPROVED', toStatus: 'APPROVED', changedById: users.hr },
      });
    }
  }

  const lastMonth = new Date();
  lastMonth.setDate(1);
  lastMonth.setMonth(lastMonth.getMonth() - 1);
  for (const [i, userId] of Object.values(users).entries()) {
    const basicSalary = 4000 + i * 1500;
    await tx.payslip.upsert({
      where: {
        organizationId_userId_year_month: {
          organizationId,
          userId,
          year: lastMonth.getFullYear(),
          month: lastMonth.getMonth() + 1,
        },
      },
      update: {},
      create: {
        organizationId,
        userId,
        year: lastMonth.getFullYear(),
        month: lastMonth.getMonth() + 1,
        basicSalary,
        allowances: 300,
        deductions: 450,
        netSalary: basicSalary + 300 - 450,
        status: 'paid',
      },
    });
  }

  await tx.announcement.create({
    data: {
      organizationId,
      title: 'Welcome to the new HR portal',
      content: 'Leave requests now go to your manager first, then HR.',
      author: 'Hana Rahman',
      category: 'General',
      userId: users.hr,
    },
  });
}

async function main() {
  if (await prisma.organization.findUnique({ where: { slug: 'acme' } })) {
    console.log('"acme" already exists, nothing to seed');
    return;
  }

  const organization = await prisma.organization.create({ data: { name: 'Acme Inc', slug: 'acme' } });
  const users = await createUsers(organization.id);
  await prisma.$transaction((tx) => seedTenantData(tx, organization.id, users));

  console.log(`seeded "${organization.slug}"; sign in with any @acme.test user, password ${PASSWORD}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

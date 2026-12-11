# Features

| Feature                                                                             | Status  | Where                                                                                       |
| ----------------------------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------- |
| Sign up                                                                             | done    | `app/signup`, `components/auth/signup-form.tsx`, `app/api/auth/register`                    |
| Create organization after sign up                                                   | done    | `app/onboarding`, `server/organizations/organization-service.ts`                            |
| Invite by email (link shown, not emailed)                                           | done    | `server/invites/invite-service.ts`, `app/[org]/(admin)/admin/invites`, `app/invite/[token]` |
| Roles per organization (Owner, HR Admin, Manager, Employee)                         | done    | `prisma/schema.prisma` (`Membership`), `lib/roles.ts`                                       |
| Tenant routing and access checks                                                    | done    | `middleware.ts`, `lib/tenant.ts`                                                            |
| Tenant-scoped Prisma client                                                         | done    | `lib/db.ts`                                                                                 |
| Postgres Row Level Security                                                         | done    | `prisma/migrations/20261204100100_rls`                                                      |
| Leave request, manager approval, HR final approval                                  | done    | `server/leaves/`, `app/api/[org]/leaves/`, `components/leaves/`                             |
| Leave status history                                                                | done    | `LeaveStatusChange` model, `components/leaves/leave-history.tsx`                            |
| Payroll CSV export for a month                                                      | done    | `server/payroll/payroll-export.ts`, `app/api/[org]/payroll/export`                          |
| User management inside an org                                                       | done    | `server/members/`, `app/api/[org]/admin/users`                                              |
| Departments, payslips, attendance, documents, goals, announcements, support tickets | partial | `app/api/[org]/(admin\|hr\|employee)/...` (tenant-scoped, older code)                       |
| Leave policies, salary structures, onboarding checklist                             | partial | API returns mock data                                                                       |
| Projects                                                                            | partial | `app/api/[org]/projects` (stored, no edit/delete)                                           |
| Org switcher for users in several orgs                                              | planned | header dropdown                                                                             |
| Send invite emails                                                                  | planned | `server/invites/invite-service.ts`                                                          |
| Managers only approve leave for their own department                                | planned | `server/leaves/leave-service.ts`                                                            |
| Move job fields (position, department) from `User` to `Membership`                  | planned | `prisma/schema.prisma`                                                                      |
| Split the older route files (300-450 lines) into route + service                    | done    | `app/api/[org]/employee`, `app/api/[org]/hr`, `server/`                                     |
| Leave balances from real policies instead of fixed numbers                          | planned | `app/api/[org]/employee/leaves`                                                             |
| Audit log for role changes and invites                                              | planned | new `server/audit/`                                                                         |

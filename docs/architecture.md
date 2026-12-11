# Architecture

## Parts

| Part                      | What it does                                                                                                                                                                            |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `middleware.ts`           | Checks the NextAuth JWT, makes sure the user belongs to the org in the URL, checks the section role, and sets the `x-org-slug` request header.                                          |
| `lib/tenant.ts`           | `getTenant()` reads the slug header, checks the membership in the database and returns `{ organization, role, userId, db }`. `requireRole(...)` does the same and rejects other roles.  |
| `lib/db.ts`               | `tenantDb(orgId)`: a Prisma client extension that adds `organizationId` to every query on tenant tables and sets `app.org_id` for RLS. `withTenantTransaction()` for multi-step writes. |
| `prisma/migrations/*_rls` | Row Level Security policies on every tenant table.                                                                                                                                      |
| `server/`                 | Business logic, one folder per domain. Routes call these and stay thin.                                                                                                                 |
| `app/api/[org]/...`       | Route handlers. Parse input, call `requireRole`, call a service, return JSON.                                                                                                           |
| `app/[org]/...`           | Pages. `app/[org]/layout.tsx` loads the tenant and passes slug, name and role to the client through `TenantProvider`.                                                                   |

## Folder map

```
app/[org]/(admin|hr|team-lead|employee)/...   pages per section
app/api/[org]/leaves/                          approval queue, decision, history
app/api/[org]/payroll/export/                  CSV download
app/api/[org]/invites/                         create and list invites
app/api/[org]/(admin|hr|employee)/...          older CRUD routes, now thin and tenant-scoped
app/api/organizations/                         create an org (no tenant yet)
app/api/invites/[token]/                       accept an invite (no tenant yet)
server/leaves/        leave-schema, leave-workflow (state machine), leave-service (db)
server/invites/       invite-service
server/members/       member-schema, member-service (users inside an org)
server/organizations/ organization-service
server/payroll/       payroll-schema, payroll-service, payroll-export (CSV stream)
server/attendance/    attendance-schema, attendance-service (HR), employee-attendance-service, attendance-stats
server/documents/     document-schema, document-service (HR), employee-document-service
server/dashboard/     hr-dashboard-service, employee-dashboard-service (+ mock events)
server/appraisals/    appraisal-schema, appraisal-service
server/onboarding/    onboarding-schema, onboarding-service, onboarding-mock
server/goals/         goal-service
server/support/       ticket-types, ticket-service
server/announcements/ announcement-service
server/users/         current-user, profile-service (the employee's own profile)
server/departments/   department-service
server/leave-policies/, server/salary-structures/   fixed sample lists (no tables yet)
components/shared/    StatCard, StatusBadge, TableToolbar, RowActionsMenu, TrendNote
components/dashboard/<role>/<screen>.tsx       composes a screen from its <screen>/ folder
components/dashboard/<role>/<screen>/          sections, dialogs, tables, mock-data.ts, types.ts
hooks/                fetching and form state per screen (use-hr-dashboard, use-employee-leaves, ...)
lib/                  prisma, db, tenant, auth, roles, session, http-error, api-error, csv, format
prisma/               schema, migrations (incl. RLS), seed (orgs "acme" and "globex")
docker/init-db.sql    creates the hr_app role and the dev and test databases
tests/unit/           pure logic: leave state machine, CSV cells
tests/db/             against real Postgres as hr_app: tenant isolation, leave approvals, payroll CSV
```

## Request flow

```mermaid
sequenceDiagram
    participant B as Browser
    participant M as middleware.ts
    participant R as Route handler
    participant T as getTenant / requireRole
    participant S as server/ service
    participant DB as Postgres

    B->>M: GET /api/acme/leaves
    M->>M: JWT has membership for "acme"?
    M->>R: forward with x-org-slug: acme
    R->>T: requireRole("OWNER", "HR_ADMIN", "MANAGER")
    T->>DB: membership for (user, acme)
    T-->>R: { organization, role, db }
    R->>S: listApprovalQueue(tenant)
    S->>DB: BEGIN; set_config('app.org_id', ...); SELECT ... WHERE "organizationId" = ...; COMMIT
    DB-->>B: rows for acme only
```

## Leave approval flow

```mermaid
stateDiagram-v2
    [*] --> PENDING: employee requests
    PENDING --> MANAGER_APPROVED: manager approves
    PENDING --> REJECTED: manager rejects
    MANAGER_APPROVED --> APPROVED: HR approves
    MANAGER_APPROVED --> REJECTED: HR rejects
```

The rules live in `server/leaves/leave-workflow.ts`. Every change writes a `LeaveStatusChange`
row in the same transaction as the status update.

## Design decisions

- **Slug in the URL, not a subdomain.** Works on localhost and any host without wildcard DNS,
  and a user in two companies can have both open in two tabs.
- **Memberships in the JWT, checked again in the database.** Middleware runs on the edge and
  can't call Prisma, so it routes using the token. `getTenant()` re-checks against the
  `Membership` table, so a stale token never grants more than the database allows.
- **Two layers of isolation.** The Prisma extension adds the `organizationId` filter so normal
  code can't forget it. RLS is the backstop for raw SQL, a missed model in the extension, or a
  bug. Policies use `current_setting('app.org_id', true)`, which is NULL when unset, so a
  query without a tenant sees nothing instead of everything. `FORCE ROW LEVEL SECURITY` makes
  the policies apply to the table owner too, which is usually the role Prisma connects with.
- **The app never connects as a superuser.** Superusers and roles with `BYPASSRLS` skip every
  policy, `FORCE` or not. Locally the app and migrations use `hr_app` (created by
  `docker/init-db.sql`), which owns the tables but has neither. The database tests check this
  and then try to read and write another org's rows with raw SQL. In production, point
  `DATABASE_URL` at a role like that too; the default `postgres` user would silently turn RLS off.
- **`set_config(..., true)` inside a transaction.** `true` makes the setting local to the
  transaction, so it can't leak to the next request that reuses the pooled connection.
- **Users are global, memberships are per org.** One login can belong to many companies with a
  different role in each. `User` has no RLS; inside a tenant the extension only returns users
  with a membership in that org. Job fields (`position`, `departmentId`) still sit on `User`;
  moving them to `Membership` is planned.
- **Invites are not RLS-protected.** They are looked up by token before the org is known.
  The token is 32 random bytes, single use, and expires after 7 days. Accepting checks that
  the signed-in email matches the invite.
- **Leave decisions use a conditional update** (`WHERE status = <old status>`), so two
  approvers clicking at the same moment can't both win.
- **Payroll CSV is streamed** page by page with a cursor, so a large org doesn't load every
  payslip into memory. Cells that start with `=`, `+`, `-` or `@` are prefixed so spreadsheet
  apps don't run them as formulas.

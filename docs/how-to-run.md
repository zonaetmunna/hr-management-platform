# How to run

## Requirements

- Node.js 20+
- pnpm
- PostgreSQL 14+ (RLS and `set_config` are Postgres features; other databases won't work)

## Setup

```bash
pnpm install                 # also runs prisma generate
cp .env.example .env
pnpm prisma:migrate:dev      # applies the schema, tenant and RLS migrations
pnpm prisma:seed             # creates the "acme" org and four users
pnpm dev
```

Open http://localhost:3000. Seeded users (password `password123`):

| Email              | Role     | Lands on                    |
| ------------------ | -------- | --------------------------- |
| owner@acme.test    | Owner    | `/acme/admin/dashboard`     |
| hr@acme.test       | HR Admin | `/acme/hr/dashboard`        |
| manager@acme.test  | Manager  | `/acme/team-lead/dashboard` |
| employee@acme.test | Employee | `/acme/employee/dashboard`  |

To try the full flow: sign up a new account at `/signup`, create an org, invite a second
email from Admin > Invites, open the link in a private window and sign up with that email.

## Environment variables

| Name              | Example                                                     | Notes                     |
| ----------------- | ----------------------------------------------------------- | ------------------------- |
| `DATABASE_URL`    | `postgresql://postgres:postgres@localhost:5432/hr_platform` | Must be PostgreSQL        |
| `NEXTAUTH_URL`    | `http://localhost:3000`                                     | Public URL of the app     |
| `NEXTAUTH_SECRET` | long random string                                          | `openssl rand -base64 32` |
| `PRISMA_GENERATE` | `true`                                                      | Used by the Vercel build  |

## Useful commands

```bash
pnpm prisma:studio           # browse the database
pnpm prisma:migrate:reset    # drop, re-migrate and re-seed
pnpm prisma:migrate:prod     # apply migrations in production
pnpm lint
```

## If something doesn't work

- **`Can't reach database server`**: Postgres isn't running or `DATABASE_URL` is wrong.
  Start it (for example `docker run -p 5432:5432 -e POSTGRES_PASSWORD=postgres postgres:16`)
  and check host, port and database name.
- **The multi_tenant migration fails with "column organizationId contains null values"**:
  the database has rows from the old single-tenant schema. Run `pnpm prisma:migrate:reset`
  on a dev database.
- **Pages load but every list is empty**: the RLS migration is applied but queries are
  running without `app.org_id`. Make sure the code uses `tenant.db` or
  `withTenantTransaction()`, not the plain `prisma` client, for tenant tables.
- **Seed fails with "new row violates row-level security policy"**: an old seed is being
  run. The current `prisma/seed.ts` sets `app.org_id` before inserting.
- **Redirect loop to `/login`**: `NEXTAUTH_SECRET` is missing or differs between restarts.
  Set it in `.env` and restart.
- **New org or accepted invite still redirects to `/onboarding`**: the JWT still has the old
  memberships. Sign out and in again; normally the client calls `update()` to refresh it.
- **`Error: listen EADDRINUSE :::3000`**: another process uses the port. Stop it or run
  `pnpm dev -p 3001` and update `NEXTAUTH_URL`.
- **`@prisma/client did not initialize yet`**: run `pnpm prisma:generate`.

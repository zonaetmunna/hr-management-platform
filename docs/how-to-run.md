# How to run

## Requirements

- Node.js 20+ (verified on 26)
- pnpm 12 (`corepack enable` picks the version from `packageManager`)
- Docker, for the local Postgres. Any PostgreSQL 14+ works; RLS and `set_config` are Postgres features.

## Setup

```bash
pnpm install --frozen-lockfile    # also runs prisma generate
cp .env.example .env              # then set NEXTAUTH_SECRET (openssl rand -base64 32)
pnpm db:up                        # Postgres 16 in container v2-hr-db on localhost:15450
pnpm prisma:migrate:reset --force # applies all migrations, then seeds two orgs
pnpm dev -p 15451
```

`docker/init-db.sql` runs on the first start of the container. It creates the `hr_app` role and
the `hr_platform` and `hr_platform_test` databases. `hr_app` is not a superuser and has no
`BYPASSRLS`, so the RLS policies apply to the app. Don't point `DATABASE_URL` at `postgres`.

Open <http://localhost:15451>. The seed creates two organizations with the same four roles.
Every password is `password123`:

| Email                                        | Role     | Lands on                     |
| -------------------------------------------- | -------- | ---------------------------- |
| `owner@acme.test`, `owner@globex.test`       | Owner    | `/<org>/admin/dashboard`     |
| `hr@acme.test`, `hr@globex.test`             | HR Admin | `/<org>/hr/dashboard`        |
| `manager@acme.test`, `manager@globex.test`   | Manager  | `/<org>/team-lead/dashboard` |
| `employee@acme.test`, `employee@globex.test` | Employee | `/<org>/employee/dashboard`  |

Signed in as an acme user, `/globex/...` redirects back to `/acme/...` and `/api/globex/...`
returns 403.

To try the full flow: sign up a new account at `/signup`, create an org, invite a second
email from Admin > Invites, open the link in a private window and sign up with that email.

## Checks

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test        # needs the database from `pnpm db:up`
pnpm build
```

`pnpm test` migrates `hr_platform_test` first, then runs unit tests and the database tests
(tenant isolation through RLS, leave approvals, payroll CSV) as `hr_app`. Set
`TEST_DATABASE_URL` to use another database. CI (`.github/workflows/ci.yml`) runs the same
steps with a Postgres service container.

## Production build locally

`next start` reads `.env.production` before `.env`. If you have a `.env.production` with a real
database URL, the local server talks to that database. Pass the local values explicitly:

```bash
pnpm build
set -a; . ./.env; set +a; pnpm start -p 15451
```

Variables already in the environment win over every `.env*` file.

## Environment variables

| Name                | Example                                                       | Notes                                   |
| ------------------- | ------------------------------------------------------------- | --------------------------------------- |
| `DATABASE_URL`      | `postgresql://hr_app:hr_app@localhost:15450/hr_platform`      | Postgres, as a role without BYPASSRLS   |
| `NEXTAUTH_URL`      | `http://localhost:15451`                                      | Public URL of the app                   |
| `NEXTAUTH_SECRET`   | long random string                                            | `openssl rand -base64 32`               |
| `TEST_DATABASE_URL` | `postgresql://hr_app:hr_app@localhost:15450/hr_platform_test` | Optional; this is the default for tests |

## Useful commands

```bash
pnpm prisma:studio           # browse the database
pnpm prisma:migrate:reset    # drop, re-migrate and re-seed
pnpm prisma:migrate:prod     # apply migrations in production
pnpm prisma:seed             # seed again (skips orgs that already exist)
pnpm db:down                 # stop the container (data stays in the v2-hr-db-data volume)
```

## If something doesn't work

- **`Can't reach database server`**: the container isn't running or `DATABASE_URL` is wrong.
  Run `pnpm db:up` and check the port is 15450.
- **`role "hr_app" does not exist`**: the volume was created before `docker/init-db.sql` existed,
  so the init script never ran. `docker compose down -v` and `pnpm db:up` again (this deletes local data).
- **Login returns 401 and the cookies are `__Secure-`/`__Host-` prefixed under `next start`**:
  `.env.production` is being loaded, with a production `NEXTAUTH_URL` and database. Start the
  server with the local variables exported, as shown above.
- **`pnpm install` says "Ignored build scripts"**: the allow list is in `pnpm-workspace.yaml`
  (`allowBuilds`). Prisma needs its scripts to download engines.
- **The multi_tenant migration fails with "column organizationId contains null values"**:
  the database has rows from the old single-tenant schema. Run `pnpm prisma:migrate:reset`
  on a dev database.
- **Pages load but every list is empty**: queries are running without `app.org_id`. Make sure
  the code uses `tenant.db` or `withTenantTransaction()`, not the plain `prisma` client, for tenant tables.
- **Every org sees every row**: the app is connected as a superuser or a `BYPASSRLS` role.
  Use `hr_app` (or another plain role that owns the tables).
- **Redirect loop to `/login`**: `NEXTAUTH_SECRET` is missing or differs between restarts.
- **New org or accepted invite still redirects to `/onboarding`**: the JWT still has the old
  memberships. Sign out and in again; normally the client calls `update()` to refresh it.
- **`@prisma/client did not initialize yet`**: run `pnpm prisma:generate`.

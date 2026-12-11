# HR Management Platform

Multi-tenant HR system: many companies share one Postgres database, each one isolated by
`organizationId` in the app and by Row Level Security in the database. Built as a university
project, now reshaped into a small SaaS.

What sets it apart from a basic HR CRUD app:

- Companies sign up, create an organization and invite their team by link.
- Leave requests go through two approval steps (manager, then HR) with a full status history.
- Payroll for a month can be downloaded as a streamed CSV.

## Stack

Next.js 15 (App Router), React 19, TypeScript, Prisma 6, PostgreSQL, NextAuth (credentials, JWT),
Tailwind CSS 4, shadcn/ui, TanStack Query.

## Folder layout

```
app/
  [org]/                 dashboard pages, one folder per section: (admin) (hr) (team-lead) (employee)
  api/[org]/             tenant API routes, payroll/export, leaves, invites
  api/organizations/     create an organization
  api/invites/[token]/   accept an invite
  login/ signup/ onboarding/ invite/[token]/
components/              UI (leaves/, invites/, payroll/, tenant/, dashboard/, ui/)
hooks/                   client hooks, incl. use-org-api for /api/<org> URLs
lib/                     prisma client, tenant db extension, getTenant/requireRole, auth, roles
server/                  services: leaves, invites, members, organizations, payroll
prisma/                  schema, migrations (incl. the RLS migration), seed
tests/                   unit tests and database tests (RLS, leave approvals, payroll CSV)
docker/                  init script for the app role and databases
middleware.ts            session + membership check, sets the org header
```

## Quick start

```bash
pnpm install --frozen-lockfile
cp .env.example .env              # then set NEXTAUTH_SECRET
pnpm db:up                        # Postgres in Docker on port 15450
pnpm prisma:migrate:reset --force # migrate and seed the orgs "acme" and "globex"
pnpm dev -p 15451
```

Open http://localhost:15451 and sign in as `owner@acme.test` or `owner@globex.test` / `password123`.
`pnpm test` runs the RLS, leave approval and payroll CSV tests against the same Postgres.

## Docs

- [Architecture](docs/architecture.md): how tenancy, RLS and the leave workflow fit together
- [Features](docs/features.md): what is done, partial and planned
- [How to run](docs/how-to-run.md): setup, env vars, troubleshooting

## Versions

| Version | Stack                                                                                                          | Where                                      |
| ------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| v1      | Single-company HR system (university project): Next.js, Prisma, NextAuth                                       | tag `v1.0.0`                               |
| v2      | Multi-tenant HR SaaS: org per URL, PostgreSQL RLS, leave approval workflow, payroll CSV export, split services | branch `v2` (becomes `main`, tag `v2.0.0`) |

-- The app connects as hr_app, a normal role that owns the tables. Superusers
-- and BYPASSRLS roles skip row level security, so the app must never use one.
-- CREATEDB lets `prisma migrate dev` create its shadow database.
CREATE ROLE hr_app LOGIN PASSWORD 'hr_app' NOSUPERUSER NOBYPASSRLS CREATEDB;
CREATE DATABASE hr_platform OWNER hr_app;
CREATE DATABASE hr_platform_test OWNER hr_app;

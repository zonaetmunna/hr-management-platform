import { defineConfig } from "vitest/config"

// Database tests run against a separate database as the app role (hr_app), so the
// RLS policies apply exactly as they do in the running app.
const testDatabaseUrl =
  process.env.TEST_DATABASE_URL ?? "postgresql://hr_app:hr_app@localhost:15450/hr_platform_test"

export default defineConfig({
  resolve: { alias: { "@": import.meta.dirname } },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    env: { DATABASE_URL: testDatabaseUrl },
    globalSetup: ["tests/db/global-setup.ts"],
    // The database tests share one database, so files run one at a time.
    fileParallelism: false,
  },
})

import { execFileSync } from "node:child_process"
import path from "node:path"

// Brings the test database up to the latest migration before any test runs.
export default function setup() {
  const url = process.env.TEST_DATABASE_URL ?? "postgresql://hr_app:hr_app@localhost:15450/hr_platform_test"
  const prisma = path.resolve(__dirname, "../../node_modules/.bin/prisma")
  execFileSync(prisma, ["migrate", "deploy"], {
    env: { ...process.env, DATABASE_URL: url },
    stdio: "pipe",
  })
}

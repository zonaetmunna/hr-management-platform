import { HttpError } from "@/lib/http-error"
import type { Tenant } from "@/lib/tenant"

export async function findCurrentUser({ db, userId }: Tenant) {
  const user = await db.user.findUnique({ where: { id: userId } })
  if (!user) throw new HttpError(404, "User not found")
  return user
}

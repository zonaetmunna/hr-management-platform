import { authOptions } from "@/lib/auth"
import { HttpError } from "@/lib/http-error"
import { getServerSession } from "next-auth"

// For routes outside /api/[org], where there is a user but no tenant yet.
export async function requireUserId() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) throw new HttpError(401, "not signed in")
  return session.user.id
}

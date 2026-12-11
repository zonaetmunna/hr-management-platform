import { errorResponse } from "@/lib/api-error"
import { getTenant } from "@/lib/tenant"
import { getProfile, profileUpdateSchema, updateProfile } from "@/server/users/profile-service"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    return NextResponse.json(await getProfile(await getTenant()))
  } catch (error) {
    return errorResponse(error, "[EMPLOYEE_PROFILE_GET]")
  }
}

export async function PUT(request: Request) {
  try {
    const tenant = await getTenant()
    const parsed = profileUpdateSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid profile", details: parsed.error.errors }, { status: 400 })
    }
    return NextResponse.json(await updateProfile(tenant, parsed.data))
  } catch (error) {
    return errorResponse(error, "[EMPLOYEE_PROFILE_PUT]")
  }
}

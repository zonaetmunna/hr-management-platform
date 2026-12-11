import { errorResponse } from "@/lib/api-error"
import { requireUserId } from "@/lib/session"
import { createOrganization, createOrganizationSchema } from "@/server/organizations/organization-service"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const userId = await requireUserId()
    const parsed = createOrganizationSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid organization", details: parsed.error.errors },
        { status: 400 },
      )
    }

    const organization = await createOrganization(userId, parsed.data)
    return NextResponse.json(organization, { status: 201 })
  } catch (error) {
    return errorResponse(error, "error creating organization:")
  }
}

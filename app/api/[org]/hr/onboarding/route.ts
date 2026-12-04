import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { ONBOARDING_EMPLOYEES } from "@/server/onboarding/onboarding-mock"
import { onboardingSchema } from "@/server/onboarding/onboarding-schema"
import { startOnboarding } from "@/server/onboarding/onboarding-service"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    await requireRole("OWNER", "HR_ADMIN")
    return NextResponse.json(ONBOARDING_EMPLOYEES)
  } catch (error) {
    return errorResponse(error, "Error fetching onboarding employees:")
  }
}

export async function POST(request: Request) {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN")
    const parsed = onboardingSchema.safeParse(await request.json())

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid data", details: parsed.error.errors },
        { status: 400 }
      )
    }

    const onboarding = await startOnboarding(tenant, parsed.data)
    return NextResponse.json(
      { onboarding, message: "Onboarding process initiated successfully" },
      { status: 201 }
    )
  } catch (error) {
    return errorResponse(error, "Error creating onboarding record:")
  }
}

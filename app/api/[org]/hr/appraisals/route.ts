import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { appraisalFilterSchema, appraisalSchema } from "@/server/appraisals/appraisal-schema"
import { createAppraisal, listAppraisals, updateAppraisal } from "@/server/appraisals/appraisal-service"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN")
    const searchParams = Object.fromEntries(new URL(request.url).searchParams.entries())
    const parsed = appraisalFilterSchema.safeParse(searchParams)

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid query parameters", details: parsed.error.errors },
        { status: 400 },
      )
    }

    return NextResponse.json(await listAppraisals(tenant, parsed.data))
  } catch (error) {
    return errorResponse(error, "Error fetching appraisals:")
  }
}

export async function POST(request: Request) {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN")
    const parsed = appraisalSchema.safeParse(await request.json())

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid appraisal data", details: parsed.error.errors },
        { status: 400 },
      )
    }

    const appraisal = await createAppraisal(tenant, parsed.data)
    return NextResponse.json({ appraisal, message: "Appraisal created successfully" }, { status: 201 })
  } catch (error) {
    return errorResponse(error, "Error creating appraisal:")
  }
}

export async function PUT(request: Request) {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN")
    const body = await request.json()

    if (!body.id) {
      return NextResponse.json({ error: "Appraisal ID is required" }, { status: 400 })
    }

    return NextResponse.json(await updateAppraisal(tenant, body))
  } catch (error) {
    return errorResponse(error, "Error updating appraisal:")
  }
}

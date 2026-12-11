import { errorResponse } from "@/lib/api-error"
import { getTenant, requireRole } from "@/lib/tenant"
import { NextResponse } from "next/server"
import * as z from "zod"

const projectSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  status: z.string().default("active"),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional(),
})

export async function GET() {
  try {
    const { db } = await getTenant()
    const projects = await db.project.findMany({ orderBy: { startDate: "desc" } })
    return NextResponse.json(projects)
  } catch (error) {
    return errorResponse(error, "error fetching projects:")
  }
}

export async function POST(request: Request) {
  try {
    const { db, organization } = await requireRole("OWNER", "HR_ADMIN", "MANAGER")
    const parsed = projectSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Missing required fields", details: parsed.error.errors },
        { status: 400 },
      )
    }
    const project = await db.project.create({ data: { ...parsed.data, organizationId: organization.id } })
    return NextResponse.json(project, { status: 201 })
  } catch (error) {
    return errorResponse(error, "error creating project:")
  }
}

import { errorResponse } from "@/lib/api-error"
import { getTenant } from "@/lib/tenant"
import {
  createAnnouncement,
  deleteAnnouncement,
  listAnnouncements,
} from "@/server/announcements/announcement-service"
import { findCurrentUser } from "@/server/users/current-user"
import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const tenant = await getTenant()
    await findCurrentUser(tenant)
    const { searchParams } = new URL(request.url)

    return NextResponse.json(await listAnnouncements(tenant, {
      category: searchParams.get("category"),
      isImportant: searchParams.get("important") === "true",
    }))
  } catch (error) {
    return errorResponse(error, "Error fetching announcements:")
  }
}

export async function POST(request: NextRequest) {
  try {
    const tenant = await getTenant()
    const user = await findCurrentUser(tenant)

    if (tenant.role !== "OWNER" && tenant.role !== "HR_ADMIN") {
      return NextResponse.json(
        { error: "You do not have permission to create announcements" },
        { status: 403 }
      )
    }

    const data = await request.json()

    if (!data.title || !data.content || !data.category) {
      return NextResponse.json(
        { error: "Missing required fields: title, content, category" },
        { status: 400 }
      )
    }

    return NextResponse.json(await createAnnouncement(tenant, user, data), { status: 201 })
  } catch (error) {
    return errorResponse(error, "Error creating announcement:")
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const tenant = await getTenant()
    const user = await findCurrentUser(tenant)
    const announcementId = new URL(request.url).searchParams.get("id")

    if (!announcementId) {
      return NextResponse.json({ error: "Announcement ID is required" }, { status: 400 })
    }

    await deleteAnnouncement(tenant, user, announcementId)
    return NextResponse.json({ message: "Announcement deleted successfully" }, { status: 200 })
  } catch (error) {
    return errorResponse(error, "Error deleting announcement:")
  }
}

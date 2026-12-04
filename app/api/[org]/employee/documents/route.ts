import { errorResponse } from "@/lib/api-error"
import { getTenant } from "@/lib/tenant"
import {
  createEmployeeDocument,
  deleteEmployeeDocument,
  findCurrentUser,
  listVisibleDocuments,
  type NewEmployeeDocument,
} from "@/server/documents/employee-document-service"
import { NextRequest, NextResponse } from "next/server"

export async function GET() {
  try {
    const tenant = await getTenant()
    return NextResponse.json(await listVisibleDocuments(tenant))
  } catch (error) {
    return errorResponse(error, "Error fetching documents:")
  }
}

export async function POST(request: NextRequest) {
  try {
    const tenant = await getTenant()
    const user = await findCurrentUser(tenant)

    const data: NewEmployeeDocument = await request.json()
    if (!data.name || !data.category || !data.url) {
      return NextResponse.json(
        { error: "Missing required fields: name, category, url" },
        { status: 400 }
      )
    }

    const document = await createEmployeeDocument(tenant, user, data)
    return NextResponse.json(document, { status: 201 })
  } catch (error) {
    return errorResponse(error, "Error creating document:")
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const tenant = await getTenant()
    const user = await findCurrentUser(tenant)

    const documentId = new URL(request.url).searchParams.get("id")
    if (!documentId) {
      return NextResponse.json({ error: "Document ID is required" }, { status: 400 })
    }

    await deleteEmployeeDocument(tenant, user, documentId)
    return NextResponse.json({ message: "Document deleted successfully" }, { status: 200 })
  } catch (error) {
    return errorResponse(error, "Error deleting document:")
  }
}

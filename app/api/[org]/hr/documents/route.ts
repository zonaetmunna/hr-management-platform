import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { documentFilterSchema, documentSchema } from "@/server/documents/document-schema"
import { createDocument, deleteDocument, listDocuments } from "@/server/documents/document-service"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN")
    const searchParams = Object.fromEntries(new URL(request.url).searchParams.entries())
    const parsed = documentFilterSchema.safeParse(searchParams)
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid query parameters", details: parsed.error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(await listDocuments(tenant, parsed.data))
  } catch (error) {
    return errorResponse(error, "Error fetching documents:")
  }
}

export async function POST(request: Request) {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN")
    const parsed = documentSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid document data", details: parsed.error.errors },
        { status: 400 }
      )
    }

    const document = await createDocument(tenant, parsed.data)
    return NextResponse.json(
      { document, message: "Document record created successfully" },
      { status: 201 }
    )
  } catch (error) {
    return errorResponse(error, "Error creating document record:")
  }
}

export async function DELETE(request: Request) {
  try {
    const tenant = await requireRole("OWNER", "HR_ADMIN")
    const id = new URL(request.url).searchParams.get("id")
    if (!id) {
      return NextResponse.json({ error: "Document ID is required" }, { status: 400 })
    }

    await deleteDocument(tenant, id)
    return NextResponse.json({ message: "Document deleted successfully" })
  } catch (error) {
    return errorResponse(error, "Error deleting document:")
  }
}

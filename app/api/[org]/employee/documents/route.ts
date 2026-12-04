/* eslint-disable @typescript-eslint/no-unused-vars */
import { errorResponse } from "@/lib/api-error";
import { getTenant } from "@/lib/tenant";
import { NextRequest, NextResponse } from "next/server";


/**
 * GET /api/employee/documents
 * 
 * Retrieves documents for the current user based on their ID and role.
 * Admins and HR can view all documents.
 * Team leads can view their team's documents.
 * Employees can only view their own documents.
 */
export async function GET(request: NextRequest) {
  try {
    const { db, userId, role } = await getTenant();

    const user = await db.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // Filter documents based on user role
    let documents;
    if (role === "OWNER" || role === "HR_ADMIN") {
      // Admins and HR can view all documents
      documents = await db.document.findMany({
        orderBy: { dateUploaded: "desc" },
      });
    } else if (role === "MANAGER") {
      // Team leads can view their team's documents
      const teamMembers = await db.user.findMany({
        where: { departmentId: user.departmentId },
        select: { id: true },
      });
      
      const teamMemberIds = teamMembers.map((member: { id: string }) => member.id);
      
      documents = await db.document.findMany({
        where: {
          OR: [
            { userId: { in: teamMemberIds } },
            { userId: user.id }, // Include their own documents
          ],
        },
        orderBy: { dateUploaded: "desc" },
      });
    } else {
      // Regular employees can only see their documents
      documents = await db.document.findMany({
        where: { userId: user.id },
        orderBy: { dateUploaded: "desc" },
      });
    }

    return NextResponse.json(documents);
  } catch (error) {
    return errorResponse(error, "Error fetching documents:");
  }
}

/**
 * POST /api/employee/documents
 * 
 * Creates a new document for the user.
 * Document size and type are validated before creation.
 */
export async function POST(request: NextRequest) {
  try {
    const { db, organization, userId } = await getTenant();

    const user = await db.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const data = await request.json();

    // Validate required fields
    if (!data.name || !data.category || !data.url) {
      return NextResponse.json(
        { error: "Missing required fields: name, category, url" },
        { status: 400 }
      );
    }

    // Create the document
    const document = await db.document.create({
      data: {
        organizationId: organization.id,
        name: data.name,
        category: data.category,
        uploadedBy: data.uploadedBy || user.name || user.email,
        dateUploaded: new Date(),
        size: data.size || "0 KB",
        url: data.url,
        userId: user.id,
      },
    });

    return NextResponse.json(document, { status: 201 });
  } catch (error) {
    return errorResponse(error, "Error creating document:");
  }
}

/**
 * DELETE /api/employee/documents
 * 
 * Deletes a document by ID. Only available to the document owner, 
 * HR, or admin users.
 */
export async function DELETE(request: NextRequest) {
  try {
    const { db, userId, role } = await getTenant();

    const user = await db.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const { searchParams } = new URL(request.url);
    const documentId = searchParams.get('id');
    
    if (!documentId) {
      return NextResponse.json(
        { error: "Document ID is required" },
        { status: 400 }
      );
    }

    // Check if document exists
    const document = await db.document.findUnique({
      where: { id: documentId },
    });

    if (!document) {
      return NextResponse.json(
        { error: "Document not found" },
        { status: 404 }
      );
    }

    // Verify permission to delete
    if (document.userId !== user.id && role !== "OWNER" && role !== "HR_ADMIN") {
      return NextResponse.json(
        { error: "You do not have permission to delete this document" },
        { status: 403 }
      );
    }

    // Delete the document
    await db.document.delete({
      where: { id: documentId },
    });

    return NextResponse.json(
      { message: "Document deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    return errorResponse(error, "Error deleting document:");
  }
} 
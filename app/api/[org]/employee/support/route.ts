import { errorResponse } from "@/lib/api-error";
import { getTenant } from "@/lib/tenant";
import { NextRequest, NextResponse } from "next/server";

// Add new interfaces for type safety
interface TicketWhereCondition {
  status?: string;
  department?: string;
  creatorId?: string;
  assignedId?: string;
  OR?: Array<{
    department?: string;
    creatorId?: string;
    assignedId?: string;
  }>;
}

interface Ticket {
  id: string;
  title: string;
  description: string;
  department: string;
  status: string;
  priority: string;
  creatorId: string;
  assignedId?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface TicketData {
  id?: string;
  title?: string;
  description?: string;
  department?: string;
  status?: string;
  priority?: string;
  assignedId?: string;
  message?: string;
}

/**
 * GET /api/employee/support
 * 
 * Retrieves support tickets based on user role and query parameters.
 * - Employees can only see their own tickets
 * - Department staff can see tickets assigned to their department
 * - Admins/HR can see all tickets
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

    // Parse query parameters
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const ticketId = searchParams.get('id');
    const department = searchParams.get('department');
    
    // If a specific ticket ID is requested
    if (ticketId) {
      const ticket = await db.supportTicket.findUnique({
        where: { id: ticketId },
        include: {
          creator: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          assignedTo: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          messages: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                },
              },
            },
            orderBy: { createdAt: 'asc' },
          },
        },
      });
      
      if (!ticket) {
        return NextResponse.json(
          { error: "Ticket not found" },
          { status: 404 }
        );
      }
      
      // Check if user has permission to view this ticket
      if (ticket.creatorId !== user.id && 
          ticket.assignedId !== user.id && 
          role !== "OWNER" && 
          role !== "HR_ADMIN" && 
          user.departmentId?.toLowerCase() !== ticket.department.toLowerCase()) {
        return NextResponse.json(
          { error: "You do not have permission to view this ticket" },
          { status: 403 }
        );
      }
      
      return NextResponse.json(ticket);
    }
    
    // Build the where condition based on filters and user role
    let whereCondition: TicketWhereCondition = {};
    
    // Apply status filter if provided
    if (status) {
      whereCondition.status = status;
    }
    
    // Apply department filter if provided
    if (department) {
      whereCondition.department = department;
    }
    
    // Filter by user role
    if (role === "OWNER" || role === "HR_ADMIN") {
      // Admin and HR can see all tickets
    } else if (user.departmentId) {
      // Department staff can see tickets assigned to their department
      // Or tickets created by them
      whereCondition = {
        ...whereCondition,
        OR: [
          { department: user.departmentId },
          { creatorId: user.id },
          { assignedId: user.id },
        ],
      };
    } else {
      // Regular employees can only see their own tickets
      whereCondition.creatorId = user.id;
    }

    // Get tickets with filters
    const tickets = await db.supportTicket.findMany({
      where: whereCondition,
      include: {
        creator: {
          select: {
            name: true,
            email: true,
          },
        },
        assignedTo: {
          select: {
            name: true,
            email: true,
          },
        },
        _count: {
          select: { messages: true },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });

    // Get counts for dashboard stats
    const activeTickets = tickets.filter((ticket: Ticket) => ticket.status !== 'Resolved').length;
    const resolvedTickets = tickets.filter((ticket: Ticket) => ticket.status === 'Resolved').length;

    return NextResponse.json({
      tickets,
      stats: {
        activeTickets,
        resolvedTickets,
        totalTickets: tickets.length,
      },
    });
  } catch (error) {
    return errorResponse(error, "Error fetching support tickets:");
  }
}

/**
 * POST /api/employee/support
 * 
 * Creates a new support ticket.
 */
export async function POST(request: NextRequest) {
  try {
    const { db, organization, userId, role } = await getTenant();

    const user = await db.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const data = await request.json() as TicketData;

    // Validate required fields
    if (!data.title || !data.description || !data.department) {
      return NextResponse.json(
        { error: "Missing required fields: title, description, department" },
        { status: 400 }
      );
    }

    // Create the support ticket
    const ticket = await db.supportTicket.create({
      data: {
        organizationId: organization.id,
        title: data.title,
        description: data.description,
        department: data.department,
        status: data.status || "Pending",
        priority: data.priority || "Normal",
        creatorId: user.id,
        // If assignee is provided and user is admin/HR
        assignedId: data.assignedId && (role === "OWNER" || role === "HR_ADMIN") 
          ? data.assignedId 
          : undefined,
      },
    });

    // If a message is included, add it to the ticket
    if (data.message) {
      await db.ticketMessage.create({
        data: {
          organizationId: organization.id,
          content: data.message,
          userId: user.id,
          ticketId: ticket.id,
        },
      });
    }

    return NextResponse.json(ticket, { status: 201 });
  } catch (error) {
    return errorResponse(error, "Error creating support ticket:");
  }
}

/**
 * PUT /api/employee/support
 * 
 * Updates an existing support ticket (status, assignee, etc.)
 * Or adds a reply to an existing ticket.
 */
export async function PUT(request: NextRequest) {
  try {
    const { db, organization, userId, role } = await getTenant();

    const user = await db.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const data = await request.json() as TicketData;

    if (!data.id) {
      return NextResponse.json(
        { error: "Ticket ID is required" },
        { status: 400 }
      );
    }

    // Check if ticket exists
    const existingTicket = await db.supportTicket.findUnique({
      where: { id: data.id },
    });

    if (!existingTicket) {
      return NextResponse.json(
        { error: "Ticket not found" },
        { status: 404 }
      );
    }

    // Check if user has permission to update this ticket
    const canUpdateTicket = role === "OWNER" || 
                           role === "HR_ADMIN" || 
                           existingTicket.creatorId === user.id || 
                           existingTicket.assignedId === user.id || 
                           user.departmentId?.toLowerCase() === existingTicket.department.toLowerCase();
    
    if (!canUpdateTicket) {
      return NextResponse.json(
        { error: "You do not have permission to update this ticket" },
        { status: 403 }
      );
    }

    // Handle adding a message/reply to the ticket
    if (data.message) {
      await db.ticketMessage.create({
        data: {
          organizationId: organization.id,
          content: data.message,
          userId: user.id,
          ticketId: data.id,
        },
      });
    }

    // Handle updating ticket properties
    const updateData: Partial<Ticket> = {};
    
    // Only staff can update these fields
    if (role === "OWNER" || role === "HR_ADMIN" || existingTicket.assignedId === user.id) {
      if (data.status !== undefined) {
        updateData.status = data.status;
      }
      
      if (data.priority !== undefined) {
        updateData.priority = data.priority;
      }
      
      if (data.assignedId !== undefined) {
        updateData.assignedId = data.assignedId;
      }
    }
    
    // If update data is not empty, update the ticket
    if (Object.keys(updateData).length > 0) {
      await db.supportTicket.update({
        where: { id: data.id },
        data: updateData,
      });
    }

    // Get the updated ticket with messages
    const updatedTicket = await db.supportTicket.findUnique({
      where: { id: data.id },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        messages: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    return NextResponse.json(updatedTicket);
  } catch (error) {
    return errorResponse(error, "Error updating support ticket:");
  }
} 
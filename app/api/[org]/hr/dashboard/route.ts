import { errorResponse } from "@/lib/api-error"
import { requireRole } from "@/lib/tenant"
import { NextResponse } from "next/server"

/**
 * GET /api/hr/dashboard
 * 
 * Fetches dashboard data for HR personnel.
 * Requires HR or admin authentication.
 * 
 * @returns {Promise<NextResponse>} Dashboard statistics and data
 */
export async function GET() {
  try {
    const { db } = await requireRole("OWNER", "HR_ADMIN")

    // Get total employees count
    const totalEmployees = await db.user.count()
    
    // Get new employees this month
    const startOfMonth = new Date()
    startOfMonth.setDate(1)
    startOfMonth.setHours(0, 0, 0, 0)
    
    const newEmployees = await db.user.count({
      where: {
        createdAt: {
          gte: startOfMonth
        }
      }
    })

    // Requests waiting on HR (already approved by a manager)
    const pendingLeaveRequests = await db.leave.count({
      where: {
        status: "MANAGER_APPROVED"
      }
    })

    // Get attendance rate (mocked for now, would require more complex calculation in reality)
    // In a real implementation, this would calculate based on expected vs actual attendance
    const attendanceRate = 96.5

    // Get onboarding in progress (this is a mock since we don't have an onboarding model yet)
    // In a real implementation, this would come from the database
    const onboardingInProgress = 2

    // Get department distribution
    const departments = await db.department.findMany({
      include: {
        _count: {
          select: {
            users: true
          }
        }
      }
    })

    const departmentData = departments.map((dept: { id: string; name: string; _count: { users: number } }) => {
      const employeeCount = dept._count.users
      const percentage = totalEmployees > 0 ? Math.round((employeeCount / totalEmployees) * 1000) / 10 : 0
      
      return {
        id: dept.id,
        name: dept.name,
        employeeCount,
        percentage
      }
    })

    // Mock data for upcoming events
    // In a real implementation, these would come from a calendar/events table
    const upcomingEvents = [
      { 
        id: 1, 
        type: 'birthday', 
        title: 'John Smith\'s Birthday', 
        date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      { 
        id: 2, 
        type: 'event', 
        title: 'Company Town Hall', 
        date: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString()
      },
      { 
        id: 3, 
        type: 'review', 
        title: 'Quarterly Performance Reviews', 
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      },
      { 
        id: 4, 
        type: 'event', 
        title: 'New Employee Orientation', 
        date: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString()
      }
    ]

    // Get leave statistics
    const totalLeaves = await db.leave.count({
      where: {
        startDate: {
          gte: startOfMonth
        }
      }
    })

    const approvedLeaves = await db.leave.count({
      where: {
        status: "APPROVED",
        startDate: {
          gte: startOfMonth
        }
      }
    })

    const rejectedLeaves = await db.leave.count({
      where: {
        status: "REJECTED",
        startDate: {
          gte: startOfMonth
        }
      }
    })

    const leaveStats = {
      approved: approvedLeaves,
      approvedPercentage: totalLeaves > 0 ? Math.round((approvedLeaves / totalLeaves) * 100) : 0,
      pending: pendingLeaveRequests,
      pendingPercentage: totalLeaves > 0 ? Math.round((pendingLeaveRequests / totalLeaves) * 100) : 0,
      rejected: rejectedLeaves,
      rejectedPercentage: totalLeaves > 0 ? Math.round((rejectedLeaves / totalLeaves) * 100) : 0
    }

    // Mock payroll data
    // In a real implementation, this would be calculated from payslips
    const payroll = {
      totalAmount: 875450,
      employeeCount: totalEmployees,
      averageSalary: totalEmployees > 0 ? Math.round((875450 / totalEmployees) * 100) / 100 : 0,
      paymentDate: new Date(new Date().getFullYear(), new Date().getMonth(), 30).toISOString()
    }

    // Get recent activities
    // In a real implementation, this would come from an activity log table
    // For now, we'll mock this data
    const recentActivities = [
      {
        id: 1,
        userName: 'Sarah Johnson',
        userAvatar: '/placeholder.svg',
        userInitials: 'SJ',
        action: 'Approved leave request for Michael Brown',
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 2,
        userName: 'David Wilson',
        userAvatar: '/placeholder.svg',
        userInitials: 'DW',
        action: 'Added new employee: Emma Thompson',
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 3,
        userName: 'Sarah Johnson',
        userAvatar: '/placeholder.svg',
        userInitials: 'SJ',
        action: 'Generated payroll for current month',
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 4,
        userName: 'Lisa Miller',
        userAvatar: '/placeholder.svg',
        userInitials: 'LM',
        action: 'Updated department structure',
        timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
      }
    ]

    // Build the response data
    const dashboardData = {
      stats: {
        totalEmployees,
        newEmployees,
        pendingLeaveRequests,
        attendanceRate,
        onboardingInProgress
      },
      departments: departmentData,
      upcomingEvents,
      leaveStats,
      payroll,
      recentActivities
    }

    return NextResponse.json(dashboardData)
  } catch (error) {
    return errorResponse(error, "Error fetching HR dashboard data:")
  }
} 
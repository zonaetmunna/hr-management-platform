import { getInitials } from "@/lib/format"
import { HttpError } from "@/lib/http-error"
import type { Tenant } from "@/lib/tenant"
import type {
  AttendanceEntry,
  AttendanceFilter,
  AttendanceUpdate,
} from "@/server/attendance/attendance-schema"
import type { Prisma } from "@prisma/client"

export async function listAttendance(tenant: Tenant, filter: AttendanceFilter) {
  const { userId, department, startDate, endDate, status, page = 1, limit = 20 } = filter

  const where: Prisma.AttendanceWhereInput = {}
  if (userId) where.userId = userId
  if (department) where.user = { departmentId: department }
  if (startDate || endDate) {
    const date: Prisma.DateTimeFilter = {}
    if (startDate) date.gte = new Date(startDate)
    if (endDate) date.lte = new Date(endDate)
    where.date = date
  }
  if (status) where.status = status

  const total = await tenant.db.attendance.count({ where })

  const records = await tenant.db.attendance.findMany({
    where,
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          position: true,
          avatar: true,
          department: { select: { id: true, name: true } },
        },
      },
    },
    orderBy: [{ date: "desc" }, { checkIn: "desc" }],
    skip: (page - 1) * limit,
    take: limit,
  })

  return {
    attendanceRecords: records.map((record) => ({
      ...record,
      user: { ...record.user, initials: getInitials(record.user.name) },
    })),
    pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
  }
}

export async function createAttendance(tenant: Tenant, entry: AttendanceEntry) {
  const { userId, date, checkIn, checkOut, status } = entry

  const user = await tenant.db.user.findUnique({ where: { id: userId } })
  if (!user) throw new HttpError(404, "User not found")

  const existing = await tenant.db.attendance.findFirst({ where: { userId, date: new Date(date) } })
  if (existing) throw new HttpError(409, "Attendance record already exists for this date")

  return tenant.db.attendance.create({
    data: {
      organizationId: tenant.organization.id,
      userId,
      date: new Date(date),
      checkIn: checkIn ? new Date(checkIn) : null,
      checkOut: checkOut ? new Date(checkOut) : null,
      status,
    },
    include: { user: { select: { name: true, email: true, position: true } } },
  })
}

export async function assertAttendanceExists(tenant: Tenant, id: string) {
  const record = await tenant.db.attendance.findUnique({ where: { id } })
  if (!record) throw new HttpError(404, "Attendance record not found")
}

export function updateAttendance(tenant: Tenant, update: AttendanceUpdate) {
  const { id, checkIn, checkOut, status } = update

  const data: Prisma.AttendanceUncheckedUpdateInput = {}
  if (checkIn !== undefined) data.checkIn = checkIn ? new Date(checkIn) : null
  if (checkOut !== undefined) data.checkOut = checkOut ? new Date(checkOut) : null
  if (status !== undefined) data.status = status

  return tenant.db.attendance.update({
    where: { id },
    data,
    include: { user: { select: { id: true, name: true, email: true, position: true } } },
  })
}

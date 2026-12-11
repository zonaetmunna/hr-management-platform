import * as z from "zod"

const ATTENDANCE_STATUSES = ["present", "absent", "late", "half-day", "work-from-home"] as const

const isDate = (value: string) => !isNaN(Date.parse(value))

export const attendanceFilterSchema = z.object({
  userId: z.string().optional(),
  department: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  status: z.string().optional(),
  page: z
    .string()
    .transform((val) => parseInt(val, 10))
    .optional(),
  limit: z
    .string()
    .transform((val) => parseInt(val, 10))
    .optional(),
})

export const attendanceEntrySchema = z.object({
  userId: z.string(),
  date: z.string().refine(isDate, { message: "Invalid date format" }),
  checkIn: z.string().refine(isDate, { message: "Invalid check-in time format" }).optional(),
  checkOut: z.string().refine(isDate, { message: "Invalid check-out time format" }).optional(),
  status: z.enum(ATTENDANCE_STATUSES).default("present"),
})

export const attendanceUpdateSchema = z.object({
  id: z.string(),
  checkIn: z.string().refine(isDate, { message: "Invalid check-in time format" }).optional(),
  checkOut: z.string().refine(isDate, { message: "Invalid check-out time format" }).optional(),
  status: z.enum(ATTENDANCE_STATUSES).optional(),
})

export type AttendanceFilter = z.infer<typeof attendanceFilterSchema>
export type AttendanceEntry = z.infer<typeof attendanceEntrySchema>
export type AttendanceUpdate = z.infer<typeof attendanceUpdateSchema>

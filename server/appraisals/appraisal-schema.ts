import * as z from "zod"

export const APPRAISAL_STATUSES = ["Draft", "Submitted", "Completed", "Archived"] as const

export const appraisalFilterSchema = z.object({
  userId: z.string().optional(),
  department: z.string().optional(),
  giverId: z.string().optional(),
  status: z.string().optional(),
  type: z.string().optional(),
  page: z
    .string()
    .transform((val) => parseInt(val, 10))
    .optional(),
  limit: z
    .string()
    .transform((val) => parseInt(val, 10))
    .optional(),
})

export const appraisalSchema = z.object({
  title: z.string().optional(),
  content: z.string().min(10, "Content must be at least 10 characters"),
  type: z.string().min(1, "Type is required"),
  status: z.enum(APPRAISAL_STATUSES).default("Draft"),
  giverId: z.string(),
  receiverId: z.string(),
  dueDate: z
    .string()
    .optional()
    .refine((val) => (val ? !isNaN(Date.parse(val)) : true), {
      message: "Invalid date format",
    }),
  metrics: z
    .array(
      z.object({
        name: z.string(),
        rating: z.number().min(1).max(5),
        comment: z.string().optional(),
      }),
    )
    .optional(),
})

export type AppraisalUpdate = {
  id: string
  title?: string
  content?: string
  status?: string
  dueDate?: string | null
}

export type AppraisalFilter = z.infer<typeof appraisalFilterSchema>
export type AppraisalInput = z.infer<typeof appraisalSchema>

import * as z from "zod"

export const PAYSLIP_STATUSES = ["pending", "approved", "paid"] as const

export const payrollFilterSchema = z.object({
  userId: z.string().optional(),
  department: z.string().optional(),
  month: z
    .string()
    .transform((val) => parseInt(val, 10))
    .optional(),
  year: z
    .string()
    .transform((val) => parseInt(val, 10))
    .optional(),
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

export const payslipSchema = z.object({
  userId: z.string(),
  month: z.number().min(1).max(12),
  year: z.number().min(2000).max(2100),
  basicSalary: z.number().min(0),
  allowances: z.number().min(0),
  deductions: z.number().min(0),
  status: z.enum(PAYSLIP_STATUSES).default("pending"),
})

// PUT bodies are not run through zod; only the status is checked.
export type PayslipUpdate = {
  id: string
  basicSalary?: number
  allowances?: number
  deductions?: number
  status?: string
}

export type PayrollFilter = z.infer<typeof payrollFilterSchema>
export type PayslipInput = z.infer<typeof payslipSchema>

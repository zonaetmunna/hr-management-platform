import * as z from "zod"

export const leaveFormSchema = z.object({
  type: z.string().min(1, "Leave type is required"),
  startDate: z.date({
    required_error: "Start date is required",
  }),
  endDate: z.date({
    required_error: "End date is required",
  }),
  reason: z.string().min(5, "Reason must be at least 5 characters"),
})

export type LeaveFormValues = z.infer<typeof leaveFormSchema>

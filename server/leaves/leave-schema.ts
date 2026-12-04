import * as z from "zod"

export const leaveRequestSchema = z
  .object({
    type: z.string().min(1),
    startDate: z.coerce.date(),
    endDate: z.coerce.date(),
    reason: z.string().min(5),
  })
  .refine((leave) => leave.endDate >= leave.startDate, {
    message: "End date must be after start date",
    path: ["endDate"],
  })

export const leaveDecisionSchema = z.object({
  decision: z.enum(["approve", "reject"]),
  note: z.string().max(500).optional(),
})

export type LeaveRequestInput = z.infer<typeof leaveRequestSchema>
export type LeaveDecision = z.infer<typeof leaveDecisionSchema>["decision"]

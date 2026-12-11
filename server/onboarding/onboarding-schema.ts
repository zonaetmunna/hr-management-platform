import * as z from "zod"

export const onboardingSchema = z.object({
  employeeId: z.string().optional(),
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  position: z.string().min(2, "Position must be at least 2 characters"),
  departmentId: z.string(),
  startDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Invalid date format",
  }),
  status: z.enum(["Not Started", "In Progress", "Completed"]).default("Not Started"),
  progress: z.number().min(0).max(100).default(0),
  stage: z.string().default("Pending"),
  checklistItems: z
    .array(
      z.object({
        id: z.number().optional(),
        title: z.string(),
        completed: z.boolean().default(false),
      }),
    )
    .optional(),
})

export type OnboardingInput = z.infer<typeof onboardingSchema>

import { ROLES } from "@/lib/roles"
import * as z from "zod"

export const createMemberSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(ROLES),
  position: z.string().optional(),
  departmentId: z.string().optional(),
})

export const updateMemberSchema = createMemberSchema.partial()

export type CreateMemberInput = z.infer<typeof createMemberSchema>
export type UpdateMemberInput = z.infer<typeof updateMemberSchema>

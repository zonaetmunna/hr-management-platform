import * as z from "zod"

export const userFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }).optional(),
  role: z.string().min(1, { message: "Please select a role" }),
  departmentId: z.string().optional(),
})

export type UserFormValues = z.infer<typeof userFormSchema>

export const emptyUserFormValues: UserFormValues = {
  name: "",
  email: "",
  password: "",
  role: "EMPLOYEE",
  departmentId: undefined,
}

export interface UserFormDepartment {
  id: string
  name: string
}

export interface EditableUser {
  id: string
  name: string | null
  email: string
  role: string
  departmentId: string | null
}

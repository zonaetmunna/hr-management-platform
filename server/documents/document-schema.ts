import * as z from "zod"

export const documentFilterSchema = z.object({
  userId: z.string().optional(),
  category: z.string().optional(),
  search: z.string().optional(),
  page: z
    .string()
    .transform((val) => parseInt(val, 10))
    .optional(),
  limit: z
    .string()
    .transform((val) => parseInt(val, 10))
    .optional(),
})

export const documentSchema = z.object({
  name: z.string().min(1, "Document name is required"),
  category: z.string().min(1, "Category is required"),
  userId: z.string(),
  size: z.string(),
  url: z.string().url("Invalid URL format"),
})

export type DocumentFilter = z.infer<typeof documentFilterSchema>
export type DocumentInput = z.infer<typeof documentSchema>

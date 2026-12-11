import { getInitials } from "@/lib/format"
import { HttpError } from "@/lib/http-error"
import type { Tenant } from "@/lib/tenant"
import * as z from "zod"

export const profileUpdateSchema = z.object({
  name: z.string().trim().min(1).max(100),
})

// Education, experience and skills have no tables yet; the profile page shows these samples.
const SAMPLE_BACKGROUND = {
  education: [
    { id: 1, degree: "Master of Computer Science", institution: "Stanford University", year: "2015-2019" },
    { id: 2, degree: "Bachelor of Engineering", institution: "MIT", year: "2011-2015" },
  ],
  experience: [
    { id: 1, position: "Senior Developer", company: "Current Company", duration: "2020 - Present" },
    { id: 2, position: "Software Engineer", company: "Previous Company", duration: "2015 - 2020" },
  ],
  skills: ["JavaScript", "React", "Node.js", "TypeScript", "AWS", "Docker"],
}

export async function getProfile({ db, userId }: Tenant) {
  const user = await db.user.findUnique({ where: { id: userId }, include: { department: true } })
  if (!user) throw new HttpError(404, "User not found")

  const documents = await db.document.findMany({ where: { userId }, orderBy: { dateUploaded: "desc" } })

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    avatar: user.avatar || "/placeholder.svg",
    initials: getInitials(user.name) || "NA",
    position: user.position,
    department: user.department?.name,
    departmentId: user.departmentId,
    joinDate: user.createdAt,
    status: "Active",
    ...SAMPLE_BACKGROUND,
    documents: documents.map((doc) => ({
      id: doc.id,
      name: doc.name,
      type: doc.category,
      size: doc.size,
      date: doc.dateUploaded,
      url: doc.url,
    })),
  }
}

export async function updateProfile({ db, userId }: Tenant, input: z.infer<typeof profileUpdateSchema>) {
  const user = await db.user.update({ where: { id: userId }, data: { name: input.name } })
  return { id: user.id, name: user.name, initials: getInitials(user.name) || "NA" }
}

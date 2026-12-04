import { prisma } from "@/lib/prisma"
import { hash } from "bcryptjs"
import { NextResponse } from "next/server"
import * as z from "zod"

const registerSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(8, { message: "Password must be at least 8 characters" }),
})

// Creates an account only. The user then creates an organization or accepts an invite.
export async function POST(request: Request) {
  const result = registerSchema.safeParse(await request.json())
  if (!result.success) {
    return NextResponse.json({ error: "Invalid request data", details: result.error.errors }, { status: 400 })
  }

  const { name, email, password } = result.data
  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    return NextResponse.json({ error: "User with this email already exists" }, { status: 409 })
  }

  const user = await prisma.user.create({
    data: { name, email, password: await hash(password, 10) },
    select: { id: true, name: true, email: true },
  })
  return NextResponse.json({ user }, { status: 201 })
}

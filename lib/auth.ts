import { prisma } from "@/lib/prisma"
import type { Role } from "@/lib/roles"
import { compare } from "bcryptjs"
import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

export interface MembershipClaim {
  slug: string
  role: Role
}

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      name: string
      email: string
      memberships: MembershipClaim[]
    }
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string
    memberships?: MembershipClaim[]
  }
}

// Memberships ride along in the JWT so middleware can route without a db call.
// getTenant() re-checks against the database, so a stale token can't widen access.
async function loadMemberships(userId: string): Promise<MembershipClaim[]> {
  const memberships = await prisma.membership.findMany({
    where: { userId },
    select: { role: true, organization: { select: { slug: true } } },
    orderBy: { createdAt: "asc" },
  })
  return memberships.map((m) => ({ slug: m.organization.slug, role: m.role }))
}

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        const user = await prisma.user.findUnique({ where: { email: credentials.email } })
        if (!user) return null

        const isPasswordValid = await compare(credentials.password, user.password)
        if (!isPasswordValid) return null

        return { id: user.id, email: user.email, name: user.name }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger }) {
      if (user) token.id = user.id
      // Refresh on sign in and when the client calls update() after creating
      // or joining an organization.
      if (token.id && (user || trigger === "update")) {
        token.memberships = await loadMemberships(token.id)
      }
      return token
    },
    async session({ token, session }) {
      session.user.id = token.id as string
      session.user.name = token.name ?? ""
      session.user.email = token.email ?? ""
      session.user.memberships = token.memberships ?? []
      return session
    },
  },
}

import type { MembershipClaim } from "@/lib/auth"
import { ORG_HEADER } from "@/lib/org-header"
import { homePath, SECTION_ROLES, sectionFromPath } from "@/lib/roles"
import { getToken } from "next-auth/jwt"
import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

const PUBLIC_PATHS = new Set(["/login", "/signup"])
// Top-level paths that are not org slugs.
const APP_PATHS = new Set(["onboarding", "invite"])

function startPage(memberships: MembershipClaim[]) {
  const first = memberships[0]
  return first ? homePath(first.slug, first.role) : "/onboarding"
}

function withOrgHeader(request: NextRequest, slug: string | null) {
  const headers = new Headers(request.headers)
  headers.delete(ORG_HEADER)
  if (slug) headers.set(ORG_HEADER, slug)
  return NextResponse.next({ request: { headers } })
}

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET })
  const memberships = token?.memberships ?? []
  const path = request.nextUrl.pathname
  const segments = path.split("/").filter(Boolean)
  const isApi = segments[0] === "api"

  if (isApi) {
    // /api/[org]/... ; other API routes (organizations, invites) check the session themselves.
    const slug = segments[1]
    if (!slug || slug === "organizations" || slug === "invites") {
      return withOrgHeader(request, null)
    }
    if (!token) return NextResponse.json({ error: "not signed in" }, { status: 401 })
    if (!memberships.some((m) => m.slug === slug)) {
      return NextResponse.json({ error: "not a member of this organization" }, { status: 403 })
    }
    return withOrgHeader(request, slug)
  }

  if (!token) {
    if (PUBLIC_PATHS.has(path)) return withOrgHeader(request, null)
    const login = new URL("/login", request.url)
    login.searchParams.set("callbackUrl", path)
    return NextResponse.redirect(login)
  }

  if (path === "/" || PUBLIC_PATHS.has(path)) {
    return NextResponse.redirect(new URL(startPage(memberships), request.url))
  }

  if (APP_PATHS.has(segments[0])) return withOrgHeader(request, null)

  const [slug, sectionSegment] = segments
  const membership = memberships.find((m) => m.slug === slug)
  if (!membership) {
    return NextResponse.redirect(new URL(startPage(memberships), request.url))
  }

  const section = sectionFromPath(sectionSegment)
  if (!section || !SECTION_ROLES[section].includes(membership.role)) {
    return NextResponse.redirect(new URL(homePath(slug, membership.role), request.url))
  }

  return withOrgHeader(request, slug)
}

export const config = {
  matcher: ["/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg)$).*)"],
}

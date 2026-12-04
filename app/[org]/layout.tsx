import { TenantProvider } from "@/components/tenant/tenant-provider"
import { HttpError } from "@/lib/http-error"
import { getTenant } from "@/lib/tenant"
import { redirect } from "next/navigation"
import type React from "react"

async function loadTenant() {
  try {
    return await getTenant()
  } catch (error) {
    // Middleware normally catches this first; a stale token can still get here.
    if (error instanceof HttpError) redirect("/")
    throw error
  }
}

export default async function OrganizationLayout({ children }: { children: React.ReactNode }) {
  const { organization, role } = await loadTenant()

  return (
    <TenantProvider tenant={{ slug: organization.slug, name: organization.name, role }}>
      {children}
    </TenantProvider>
  )
}

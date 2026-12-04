"use client"

import type { Role } from "@/lib/roles"
import { createContext, useContext, type ReactNode } from "react"

export interface CurrentTenant {
  slug: string
  name: string
  role: Role
}

const TenantContext = createContext<CurrentTenant | null>(null)

export function TenantProvider({ tenant, children }: { tenant: CurrentTenant; children: ReactNode }) {
  return <TenantContext.Provider value={tenant}>{children}</TenantContext.Provider>
}

export function useCurrentTenant() {
  const tenant = useContext(TenantContext)
  if (!tenant) throw new Error("useCurrentTenant must be used inside an organization page")
  return tenant
}

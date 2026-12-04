"use client"

import { Button } from "@/components/ui/button"
import { LogOut, Package2 } from "lucide-react"
import { useCurrentTenant } from "@/components/tenant/tenant-provider"
import type { Section } from "@/lib/roles"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { getExtraModules, SIDEBAR_NAV, type SidebarNavItem } from "@/components/dashboard/dashboard-sidebar/sidebar-nav"
import { SidebarNavLink } from "@/components/dashboard/dashboard-sidebar/sidebar-nav-link"

interface DashboardSidebarProps {
  isOpen?: boolean
  section: Section
  onLogout?: () => void
}

export function DashboardSidebar({ isOpen, section, onLogout }: DashboardSidebarProps) {
  const pathname = usePathname()
  const { slug } = useCurrentTenant()
  const orgHref = (href: string) => `/${slug}${href}`

  if (!isOpen) {
    return null
  }

  const renderLink = (item: SidebarNavItem) => (
    <SidebarNavLink
      key={item.href}
      item={item}
      href={orgHref(item.href)}
      active={pathname === orgHref(item.href)}
    />
  )

  return (
    <div className="fixed inset-y-0 left-0 z-20 w-64 transform border-r bg-background transition-transform duration-200 ease-in-out md:relative md:translate-x-0">
      <div className="flex h-16 items-center border-b px-6">
        <Link href={orgHref(`/${section}/dashboard`)} className="flex items-center gap-2 font-semibold">
          <Package2 className="h-6 w-6" />
          <span>HR System</span>
        </Link>
      </div>
      <div className="flex flex-col h-[calc(100vh-4rem)] overflow-y-auto py-4">
        <nav className="space-y-1 px-2">
          {SIDEBAR_NAV[section].map(renderLink)}
        </nav>

        {section === "admin" && (
          <div className="px-3 py-2 mt-6">
            <h2 className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Extra Modules
            </h2>
            <nav className="space-y-1">
              {getExtraModules(section).map(renderLink)}
            </nav>
          </div>
        )}

        <div className="mt-auto px-3 py-2">
          <Button
            variant="ghost"
            className="w-full justify-start text-red-500 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/20"
            onClick={onLogout}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Log Out
          </Button>
        </div>
      </div>
    </div>
  )
}

"use client"

import type React from "react"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import type { Section } from "@/lib/roles"
import { signOut } from "next-auth/react"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

interface DashboardLayoutProps {
  children: React.ReactNode
  section: Section
}

export function DashboardLayout({ children, section }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const pathname = usePathname()

  useEffect(() => {
    const handleResize = () => setSidebarOpen(window.innerWidth >= 768)

    window.addEventListener("resize", handleResize)
    handleResize()

    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Close the sidebar on mobile after navigating.
  useEffect(() => {
    if (window.innerWidth < 768) {
      setSidebarOpen(false)
    }
  }, [pathname])

  const handleLogout = () => signOut({ callbackUrl: "/login" })

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        section={section}
        onLogout={handleLogout}
      />
      <div className="flex flex-1">
        <DashboardSidebar isOpen={sidebarOpen} section={section} onLogout={handleLogout} />
        <main className="flex-1 overflow-y-auto bg-gray-50 p-4 dark:bg-gray-900 md:p-6">{children}</main>
      </div>
    </div>
  )
}

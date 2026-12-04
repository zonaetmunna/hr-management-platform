import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import type React from "react"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout section="admin">{children}</DashboardLayout>
}

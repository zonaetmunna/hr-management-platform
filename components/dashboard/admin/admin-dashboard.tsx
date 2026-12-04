"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAdminDashboardStats } from "@/hooks/use-admin-dashboard-stats"
import { useState } from "react"
import { ActivitiesTab } from "@/components/dashboard/admin/admin-dashboard/activities-tab"
import { AdminStatCards } from "@/components/dashboard/admin/admin-dashboard/admin-stat-cards"
import { createMockSystemStatus } from "@/components/dashboard/admin/admin-dashboard/mock-data"
import { OverviewTab } from "@/components/dashboard/admin/admin-dashboard/overview-tab"
import { SystemTab } from "@/components/dashboard/admin/admin-dashboard/system-tab"

export function AdminDashboard() {
  const { stats, loading } = useAdminDashboardStats()
  // Held here so the random figures stay fixed while switching tabs.
  const [systemStatus] = useState(createMockSystemStatus)

  if (loading) {
    return <div className="flex items-center justify-center h-96">Loading dashboard data...</div>
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Admin Dashboard</h2>
        <p className="text-muted-foreground">Welcome back! Here&apos;s an overview of your HR system.</p>
      </div>

      <AdminStatCards stats={stats} />

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="activities">Recent Activities</TabsTrigger>
          <TabsTrigger value="system">System Health</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <OverviewTab stats={stats} />
        </TabsContent>

        <TabsContent value="activities" className="space-y-4">
          <ActivitiesTab />
        </TabsContent>

        <TabsContent value="system" className="space-y-4">
          <SystemTab systemStatus={systemStatus} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useCurrentTenant } from "@/components/tenant/tenant-provider"
import { useHrDashboard } from "@/hooks/use-hr-dashboard"
import { ActivitiesTab } from "@/components/dashboard/hr/hr-dashboard/activities-tab"
import { HrStatCards } from "@/components/dashboard/hr/hr-dashboard/hr-stat-cards"
import { OverviewTab } from "@/components/dashboard/hr/hr-dashboard/overview-tab"
import { QuickLinksTab } from "@/components/dashboard/hr/hr-dashboard/quick-links-tab"

export function HRDashboard() {
  const { slug } = useCurrentTenant()
  const { dashboardData, isLoading, error } = useHrDashboard()

  if (isLoading || !dashboardData) {
    return <div className="flex items-center justify-center h-64">Loading dashboard data...</div>
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <p className="text-red-500">Error: {error}</p>
        <Button className="mt-4" onClick={() => window.location.reload()}>Retry</Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">HR Dashboard</h2>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s an overview of your HR department.
        </p>
      </div>

      <HrStatCards stats={dashboardData.stats} />

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="activities">Recent Activities</TabsTrigger>
          <TabsTrigger value="quicklinks">Quick Links</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <OverviewTab data={dashboardData} slug={slug} />
        </TabsContent>

        <TabsContent value="activities" className="space-y-4">
          <ActivitiesTab activities={dashboardData.recentActivities} />
        </TabsContent>

        <TabsContent value="quicklinks" className="space-y-4">
          <QuickLinksTab slug={slug} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

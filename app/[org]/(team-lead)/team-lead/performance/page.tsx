import { ImprovementTab } from "@/components/dashboard/team-lead/performance/improvement-tab"
import { MetricsTab } from "@/components/dashboard/team-lead/performance/metrics-tab"
import { OverviewTab } from "@/components/dashboard/team-lead/performance/overview-tab"
import { PerformanceStatCards } from "@/components/dashboard/team-lead/performance/performance-stat-cards"
import { TopPerformersTab } from "@/components/dashboard/team-lead/performance/top-performers-tab"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TeamLeadPerformancePage() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Team Performance</h2>
        <p className="text-muted-foreground">
          Monitor and analyze your team&apos;s performance metrics and individual achievements.
        </p>
      </div>

      <PerformanceStatCards />

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Team Members</TabsTrigger>
          <TabsTrigger value="top">Top Performers</TabsTrigger>
          <TabsTrigger value="improvement">Needs Improvement</TabsTrigger>
          <TabsTrigger value="metrics">Team Metrics</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          <OverviewTab />
        </TabsContent>
        <TabsContent value="top" className="mt-4">
          <TopPerformersTab />
        </TabsContent>
        <TabsContent value="improvement" className="mt-4">
          <ImprovementTab />
        </TabsContent>
        <TabsContent value="metrics" className="mt-4">
          <MetricsTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { DistributionCard } from "@/components/dashboard/team-lead/performance/distribution-card"
import { teamMembers, teamMetrics } from "@/components/dashboard/team-lead/performance/mock-data"
import {
  excellentPerformers,
  goodPerformers,
  needsImprovement,
} from "@/components/dashboard/team-lead/performance/performance-stats"

const averages = [
  { label: "Average Productivity", value: teamMetrics.averageProductivity },
  { label: "Average Task Completion", value: teamMetrics.averageTaskCompletion },
  { label: "Average Quality Score", value: teamMetrics.averageQualityScore },
  { label: "Average Attendance", value: teamMetrics.averageAttendance },
]

const performanceDistribution = [
  { label: "Excellent", dotClassName: "bg-green-500", count: excellentPerformers.length },
  { label: "Good", dotClassName: "bg-blue-500", count: goodPerformers.length },
  { label: "Needs Improvement", dotClassName: "bg-yellow-500", count: needsImprovement.length },
]

const projectDistribution = [
  { label: "On Track", dotClassName: "bg-green-500", count: teamMetrics.projectsOnTrack },
  { label: "At Risk", dotClassName: "bg-yellow-500", count: teamMetrics.projectsAtRisk },
]

export function MetricsTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Performance Metrics</CardTitle>
        <CardDescription>Overview of the team&apos;s key performance indicators.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {averages.map(({ label, value }) => (
            <div key={label}>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">{label}</span>
                <span className="text-sm font-medium">{value}%</span>
              </div>
              <Progress value={value} className="h-2" />
            </div>
          ))}

          <div className="grid gap-4 grid-cols-2 mt-6">
            <DistributionCard
              title="Performance Distribution"
              total={teamMembers.length}
              rows={performanceDistribution}
            />
            <DistributionCard
              title="Project Status"
              total={teamMetrics.totalProjects}
              rows={projectDistribution}
            />
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Generate Comprehensive Report</Button>
      </CardFooter>
    </Card>
  )
}

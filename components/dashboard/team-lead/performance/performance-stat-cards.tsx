import { StatCard } from "@/components/shared/stat-card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Award, BarChart, PieChart, Users } from "lucide-react"
import { teamMembers, teamMetrics } from "@/components/dashboard/team-lead/performance/mock-data"
import { excellentPerformers } from "@/components/dashboard/team-lead/performance/performance-stats"

export function PerformanceStatCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Team Productivity"
        icon={BarChart}
        value={<>{teamMetrics.averageProductivity}%</>}
        description={<>+{teamMetrics.improvementFromLastMonth}% from last month</>}
      >
        <Progress value={teamMetrics.averageProductivity} className="h-2 mt-2" />
      </StatCard>
      <StatCard
        title="Projects Status"
        icon={PieChart}
        value={
          <>
            {teamMetrics.projectsOnTrack}/{teamMetrics.totalProjects}
          </>
        }
        description="Projects on track"
      >
        <div className="mt-3 flex gap-2">
          <Badge
            variant="outline"
            className="bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400"
          >
            {teamMetrics.projectsOnTrack} On Track
          </Badge>
          <Badge
            variant="outline"
            className="bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400"
          >
            {teamMetrics.projectsAtRisk} At Risk
          </Badge>
        </div>
      </StatCard>
      <StatCard
        title="Top Performers"
        icon={Award}
        value={excellentPerformers.length}
        description="Team members with excellent performance"
      />
      <StatCard title="Team Size" icon={Users} value={teamMembers.length} description="Active team members" />
    </div>
  )
}

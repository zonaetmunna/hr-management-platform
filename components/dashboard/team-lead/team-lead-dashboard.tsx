"use client"

import { LeaveRequestsCard } from "@/components/dashboard/team-lead/team-lead-dashboard/leave-requests-card"
import { dashboardStats } from "@/components/dashboard/team-lead/team-lead-dashboard/mock-data"
import { ProjectStatusCard } from "@/components/dashboard/team-lead/team-lead-dashboard/project-status-card"
import { TeamFeedbackCard } from "@/components/dashboard/team-lead/team-lead-dashboard/team-feedback-card"
import { TeamMembersCard } from "@/components/dashboard/team-lead/team-lead-dashboard/team-members-card"
import { TeamPerformanceCard } from "@/components/dashboard/team-lead/team-lead-dashboard/team-performance-card"
import { TrendStatCard } from "@/components/dashboard/team-lead/trend-stat-card"

export function TeamLeadDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Team Lead Dashboard</h2>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s what&apos;s happening with your team.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {dashboardStats.map((stat) => (
          <TrendStatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <TeamMembersCard />
        <LeaveRequestsCard />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ProjectStatusCard />
        <TeamPerformanceCard />
        <TeamFeedbackCard />
      </div>
    </div>
  )
}

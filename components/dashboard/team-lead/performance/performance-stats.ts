import { teamMembers, type TeamMember } from "@/components/dashboard/team-lead/performance/mock-data"

export const excellentPerformers = teamMembers.filter((m) => m.status === "Excellent")
export const goodPerformers = teamMembers.filter((m) => m.status === "Good")
export const needsImprovement = teamMembers.filter((m) => m.status === "Needs Improvement")

export function getAveragePerformance(member: TeamMember) {
  return Math.round(
    (member.productivity + member.taskCompletion + member.qualityScore + member.attendance) / 4,
  )
}

export const sortedByPerformance = [...teamMembers].sort(
  (a, b) => getAveragePerformance(b) - getAveragePerformance(a),
)

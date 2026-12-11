import { StatCard } from "@/components/shared/stat-card"
import { Clock, MessageCircle, MessageSquare, ThumbsUp } from "lucide-react"
import { feedbackFromTeam, feedbackToTeam } from "@/components/dashboard/team-lead/feedback/mock-data"

const positiveFeedbackCount = feedbackToTeam.filter(
  (f) => f.type === "Positive" && f.status === "Delivered",
).length
const constructiveFeedbackCount = feedbackToTeam.filter(
  (f) => f.type === "Constructive" && f.status === "Delivered",
).length
const draftFeedbackCount = feedbackToTeam.filter((f) => f.status === "Draft").length

export function FeedbackStatCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Positive Feedback Given" icon={ThumbsUp} value={positiveFeedbackCount} />
      <StatCard title="Constructive Feedback" icon={MessageSquare} value={constructiveFeedbackCount} />
      <StatCard title="Draft Feedback" icon={Clock} value={draftFeedbackCount} />
      <StatCard title="Feedback Received" icon={MessageCircle} value={feedbackFromTeam.length} />
    </div>
  )
}

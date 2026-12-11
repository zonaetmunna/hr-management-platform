import { FeedbackFromTeamTab } from "@/components/dashboard/team-lead/feedback/feedback-from-team-tab"
import { FeedbackStatCards } from "@/components/dashboard/team-lead/feedback/feedback-stat-cards"
import { FeedbackToTeamTab } from "@/components/dashboard/team-lead/feedback/feedback-to-team-tab"
import { NewFeedbackTab } from "@/components/dashboard/team-lead/feedback/new-feedback-tab"
import { PendingFeedbackTab } from "@/components/dashboard/team-lead/feedback/pending-feedback-tab"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TeamLeadFeedbackPage() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Team Feedback</h2>
        <p className="text-muted-foreground">
          Provide and receive feedback to help your team grow and improve.
        </p>
      </div>

      <FeedbackStatCards />

      <Tabs defaultValue="to-team">
        <TabsList>
          <TabsTrigger value="to-team">Feedback to Team</TabsTrigger>
          <TabsTrigger value="from-team">Feedback from Team</TabsTrigger>
          <TabsTrigger value="pending">Pending Feedback</TabsTrigger>
          <TabsTrigger value="new-feedback">New Feedback</TabsTrigger>
        </TabsList>

        <TabsContent value="to-team" className="mt-4">
          <FeedbackToTeamTab />
        </TabsContent>
        <TabsContent value="from-team" className="space-y-4 mt-4">
          <FeedbackFromTeamTab />
        </TabsContent>
        <TabsContent value="pending" className="mt-4">
          <PendingFeedbackTab />
        </TabsContent>
        <TabsContent value="new-feedback" className="mt-4">
          <NewFeedbackTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}

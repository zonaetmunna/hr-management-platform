import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { getFeedbackTypeClasses } from "@/components/dashboard/team-lead/feedback/feedback-classes"
import { formatDate } from "@/lib/format"
import { feedbackFromTeam } from "@/components/dashboard/team-lead/feedback/mock-data"

export function FeedbackFromTeamTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Feedback from Team Members</CardTitle>
        <CardDescription>View feedback that your team has shared with you.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {feedbackFromTeam.map((feedback) => (
          <Card key={feedback.id} className="border border-muted">
            <CardHeader className="pb-2">
              <div className="flex justify-between">
                <div>
                  <CardTitle className="text-base">{feedback.sender}</CardTitle>
                  <CardDescription>
                    {feedback.position} • {formatDate(feedback.date)}
                  </CardDescription>
                </div>
                <Badge className={getFeedbackTypeClasses(feedback.type)}>{feedback.type}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{feedback.content}</p>
            </CardContent>
            <CardFooter className="pt-0">
              <Button variant="ghost" size="sm" className="ml-auto">
                Respond
              </Button>
            </CardFooter>
          </Card>
        ))}
      </CardContent>
    </Card>
  )
}

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getInitials } from "@/lib/format"
import { recentFeedback } from "@/components/dashboard/team-lead/team-lead-dashboard/mock-data"

export function TeamFeedbackCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Feedback</CardTitle>
        <CardDescription>Recent feedback from team members</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentFeedback.map((feedback) => (
            <div key={feedback.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src="/placeholder.svg" alt="Avatar" />
                    <AvatarFallback>{getInitials(feedback.name)}</AvatarFallback>
                  </Avatar>
                  <h3 className="text-sm font-medium">{feedback.name}</h3>
                </div>
                <span className="text-xs text-muted-foreground">{feedback.time}</span>
              </div>
              <p className="text-sm text-muted-foreground">{feedback.message}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="outline" size="sm">
            Send Feedback
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

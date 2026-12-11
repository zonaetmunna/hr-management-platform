import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  getFeedbackStatusClasses,
  getFeedbackTypeClasses,
} from "@/components/dashboard/team-lead/feedback/feedback-classes"
import { formatDate } from "@/lib/format"
import { feedbackToTeam } from "@/components/dashboard/team-lead/feedback/mock-data"

export function FeedbackToTeamTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Feedback to Team Members</CardTitle>
        <CardDescription>Review the feedback you&apos;ve provided to your team members.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Team Member</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {feedbackToTeam.map((feedback) => (
              <TableRow key={feedback.id}>
                <TableCell className="font-medium">
                  <div>
                    {feedback.recipient}
                    <div className="text-sm text-muted-foreground">{feedback.position}</div>
                  </div>
                </TableCell>
                <TableCell>{formatDate(feedback.date)}</TableCell>
                <TableCell>
                  <Badge className={getFeedbackTypeClasses(feedback.type)}>{feedback.type}</Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={getFeedbackStatusClasses(feedback.status)}>
                    {feedback.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

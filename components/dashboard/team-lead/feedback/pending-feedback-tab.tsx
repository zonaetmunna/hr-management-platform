import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle } from "lucide-react"
import { formatDate } from "@/lib/format"
import { pendingFeedback } from "@/components/dashboard/team-lead/feedback/mock-data"

export function PendingFeedbackTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending Feedback</CardTitle>
        <CardDescription>Scheduled and upcoming feedback due for your team members.</CardDescription>
      </CardHeader>
      <CardContent>
        {pendingFeedback.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Team Member</TableHead>
                <TableHead>Position</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="w-[120px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingFeedback.map((feedback) => (
                <TableRow key={feedback.id}>
                  <TableCell className="font-medium">{feedback.recipient}</TableCell>
                  <TableCell>{feedback.position}</TableCell>
                  <TableCell>{formatDate(feedback.dueDate)}</TableCell>
                  <TableCell>{feedback.type}</TableCell>
                  <TableCell>
                    <Button size="sm">Write Feedback</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
            <h3 className="text-xl font-medium mb-1">All caught up!</h3>
            <p className="text-muted-foreground">You have no pending feedback to complete.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

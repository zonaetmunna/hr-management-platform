import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getMemberStatusClasses } from "@/components/dashboard/team-lead/performance/member-status-classes"
import { teamMembers } from "@/components/dashboard/team-lead/performance/mock-data"

const METRIC_KEYS = ["productivity", "taskCompletion", "qualityScore", "attendance"] as const

export function OverviewTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Performance Overview</CardTitle>
        <CardDescription>Detailed performance metrics for all team members.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Team Member</TableHead>
              <TableHead>Position</TableHead>
              <TableHead className="text-center">Productivity</TableHead>
              <TableHead className="text-center">Task Completion</TableHead>
              <TableHead className="text-center">Quality Score</TableHead>
              <TableHead className="text-center">Attendance</TableHead>
              <TableHead className="text-center">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {teamMembers.map((member) => (
              <TableRow key={member.id}>
                <TableCell className="font-medium">{member.name}</TableCell>
                <TableCell>{member.position}</TableCell>
                {METRIC_KEYS.map((key) => (
                  <TableCell key={key} className="text-center">
                    <div className="flex flex-col items-center">
                      <span>{member[key]}%</span>
                      <Progress value={member[key]} className="h-2 w-16 mt-1" />
                    </div>
                  </TableCell>
                ))}
                <TableCell className="text-center">
                  <Badge className={getMemberStatusClasses(member.status)}>{member.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="ghost">Export Report</Button>
        <Button>Schedule Reviews</Button>
      </CardFooter>
    </Card>
  )
}

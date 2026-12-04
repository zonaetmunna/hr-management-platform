import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getInitials } from "@/lib/format"
import { MEMBER_STATUS_CLASSES } from "@/components/dashboard/team-lead/team-lead-dashboard/member-status-classes"
import { teamMembers } from "@/components/dashboard/team-lead/team-lead-dashboard/mock-data"

export function TeamMembersCard() {
  return (
    <Card className="lg:col-span-4">
      <CardHeader>
        <CardTitle>Team Members</CardTitle>
        <CardDescription>Overview of your team&apos;s status</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Employee</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Performance</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {teamMembers.map((member) => (
              <TableRow key={member.name}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/placeholder.svg" alt="Avatar" />
                      <AvatarFallback>{getInitials(member.name)}</AvatarFallback>
                    </Avatar>
                    <div>{member.name}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className={MEMBER_STATUS_CLASSES[member.status]}>{member.status}</span>
                </TableCell>
                <TableCell>{member.project}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Progress value={member.performance} className="h-2 w-16" />
                    <span className="text-xs font-medium">{member.performance}%</span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="mt-4 flex justify-end">
          <Button variant="outline" size="sm">
            View All Team Members
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

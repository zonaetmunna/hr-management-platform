import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { memberAttendanceRates } from "@/components/dashboard/team-lead/team-attendance/mock-data"

export function MemberAttendanceRates() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Member Performance</CardTitle>
        <CardDescription>Attendance rate by team member</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {memberAttendanceRates.map(({ name, rate }) => (
            <div key={name} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="font-medium">{name}</div>
                <div className="text-muted-foreground">{rate}% Attendance Rate</div>
              </div>
              <Progress value={rate} className="h-2" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

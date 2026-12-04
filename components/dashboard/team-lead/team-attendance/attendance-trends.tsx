import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3 } from "lucide-react"
import { weeklyAttendance } from "@/components/dashboard/team-lead/team-attendance/mock-data"

export function AttendanceTrends() {
  return (
    <Tabs defaultValue="weekly" className="space-y-4">
      <TabsList>
        <TabsTrigger value="weekly">Weekly Overview</TabsTrigger>
        <TabsTrigger value="monthly">Monthly Trends</TabsTrigger>
      </TabsList>

      <TabsContent value="weekly" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Attendance Overview</CardTitle>
            <CardDescription>Team attendance for the current week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {weeklyAttendance.map(({ day, summary, segments }) => (
                <div key={day} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="font-medium">{day}</div>
                    <div className="text-muted-foreground">{summary}</div>
                  </div>
                  {segments.length === 1 ? (
                    <Progress value={segments[0].value} className={segments[0].className} />
                  ) : (
                    <div className="flex w-full gap-0.5">
                      {segments.map((segment, index) => (
                        <Progress key={index} value={segment.value} className={segment.className} />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="monthly" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Attendance Trends</CardTitle>
            <CardDescription>Team attendance statistics for the current month</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center">
            <BarChart3 className="h-16 w-16 text-muted-foreground" />
            <span className="ml-4 text-muted-foreground">Monthly attendance chart visualization</span>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, TrendingUp } from "lucide-react"
import { needsImprovement } from "@/components/dashboard/team-lead/performance/performance-stats"

const IMPROVEMENT_THRESHOLD = 75

export function ImprovementTab() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center">
          <AlertTriangle className="h-5 w-5 text-yellow-500 mr-2" />
          <CardTitle>Areas for Improvement</CardTitle>
        </div>
        <CardDescription>Team members who need additional support or mentoring.</CardDescription>
      </CardHeader>
      <CardContent>
        {needsImprovement.length > 0 ? (
          <div className="space-y-4">
            {needsImprovement.map((member) => {
              const metrics = [
                { label: "Productivity", value: member.productivity },
                { label: "Task Completion", value: member.taskCompletion },
                { label: "Quality Score", value: member.qualityScore },
              ]

              return (
                <Card key={member.id}>
                  <CardHeader>
                    <CardTitle className="text-base">
                      {member.name} - {member.position}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {metrics.map(({ label, value }) => (
                        <div key={label}>
                          <div className="flex justify-between mb-1 text-sm">
                            <span>
                              {label} ({value}%)
                            </span>
                            <span
                              className={value < IMPROVEMENT_THRESHOLD ? "text-red-500" : "text-green-500"}
                            >
                              {value < IMPROVEMENT_THRESHOLD ? "Needs Improvement" : "Satisfactory"}
                            </span>
                          </div>
                          <Progress value={value} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button variant="outline">View Full Profile</Button>
                    <Button>Schedule 1:1 Meeting</Button>
                  </CardFooter>
                </Card>
              )
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <TrendingUp className="h-12 w-12 text-green-500 mb-4" />
            <h3 className="text-xl font-medium mb-1">All team members are performing well!</h3>
            <p className="text-muted-foreground">
              There are currently no team members who need improvement interventions.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

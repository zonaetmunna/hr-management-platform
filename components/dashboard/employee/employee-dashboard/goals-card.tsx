import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

import { GOALS } from "@/components/dashboard/employee/employee-dashboard/mock-data"

export function GoalsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Goals</CardTitle>
        <CardDescription>Your performance goals and progress</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {GOALS.map(({ title, due, progress }) => (
            <div key={title} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium">{title}</div>
                <div className="text-xs text-muted-foreground">Due: {due}</div>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div>Progress</div>
                <div>{progress}%</div>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="outline" size="sm">
            View All Goals
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

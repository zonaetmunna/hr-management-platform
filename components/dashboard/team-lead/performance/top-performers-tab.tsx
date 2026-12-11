import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Award } from "lucide-react"
import {
  getAveragePerformance,
  sortedByPerformance,
} from "@/components/dashboard/team-lead/performance/performance-stats"

export function TopPerformersTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Performers</CardTitle>
        <CardDescription>Team members with the highest performance metrics.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedByPerformance.slice(0, 3).map((member, index) => (
            <div key={member.id} className="flex items-center p-4 border rounded-lg">
              <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/10 text-primary mr-4">
                {index === 0 ? <Award className="h-5 w-5" /> : <span className="font-bold">{index + 1}</span>}
              </div>
              <div className="flex-1">
                <h4 className="font-medium">{member.name}</h4>
                <p className="text-sm text-muted-foreground">{member.position}</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold">{getAveragePerformance(member)}%</div>
                <p className="text-sm text-muted-foreground">Average Score</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">View Detailed Performance Analysis</Button>
      </CardFooter>
    </Card>
  )
}

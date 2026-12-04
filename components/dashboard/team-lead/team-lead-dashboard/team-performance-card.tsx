import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { performanceMetrics } from "@/components/dashboard/team-lead/team-lead-dashboard/mock-data"

export function TeamPerformanceCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Performance</CardTitle>
        <CardDescription>Performance metrics for your team</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {performanceMetrics.map(({ label, value, icon: Icon, circleClassName, iconClassName }) => (
            <div key={label} className="flex items-center gap-4">
              <div className={`flex h-16 w-16 items-center justify-center rounded-full ${circleClassName}`}>
                <Icon className={`h-8 w-8 ${iconClassName}`} />
              </div>
              <div>
                <div className="text-2xl font-bold">{value}</div>
                <div className="text-sm text-muted-foreground">{label}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="outline" size="sm">
            View Detailed Report
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

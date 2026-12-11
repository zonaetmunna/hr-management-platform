import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const KPIS = [
  { label: "Onboarding Efficiency", trend: "+12% ↑", up: true, value: 78 },
  { label: "Leave Approval Rate", trend: "+5% ↑", up: true, value: 85 },
  { label: "Employee Satisfaction", trend: "-3% ↓", up: false, value: 72 },
  { label: "Recruitment Time", trend: "+8% ↑", up: true, value: 65 },
]

export function HrPerformanceCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>HR Performance</CardTitle>
        <CardDescription>Key performance indicators</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {KPIS.map((kpi) => (
            <div key={kpi.label} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="font-medium">{kpi.label}</div>
                <div className={kpi.up ? "text-emerald-500 font-medium" : "text-red-500 font-medium"}>
                  {kpi.trend}
                </div>
              </div>
              <Progress value={kpi.value} className={kpi.up ? "h-2 bg-emerald-100" : "h-2 bg-red-100"} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

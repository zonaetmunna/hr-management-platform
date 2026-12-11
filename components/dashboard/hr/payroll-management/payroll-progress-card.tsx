import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, CheckCircle, Clock } from "lucide-react"

const PAYROLL_STEPS = [
  {
    name: "Data Collection",
    status: "Completed",
    progress: 100,
    icon: CheckCircle,
    iconClassName: "text-green-500",
  },
  {
    name: "Verification",
    status: "Completed",
    progress: 100,
    icon: CheckCircle,
    iconClassName: "text-green-500",
  },
  { name: "Processing", status: "In Progress", progress: 65, icon: Clock, iconClassName: "text-amber-500" },
  {
    name: "Disbursement",
    status: "Pending",
    progress: 0,
    icon: AlertTriangle,
    iconClassName: "text-gray-400",
  },
]

export function PayrollProgressCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payroll Progress</CardTitle>
        <CardDescription>Current month payroll processing status</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {PAYROLL_STEPS.map(({ name, status, progress, icon: Icon, iconClassName }) => (
            <div key={name} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className={`h-4 w-4 ${iconClassName}`} />
                  <div className="text-sm font-medium">{name}</div>
                </div>
                <div className="text-sm font-medium">{status}</div>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm">
            <p className="font-medium">Expected Completion</p>
            <p className="text-muted-foreground">April 30, 2023</p>
          </div>
          <Button variant="outline">View Details</Button>
        </div>
      </CardContent>
    </Card>
  )
}

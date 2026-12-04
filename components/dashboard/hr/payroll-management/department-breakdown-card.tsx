import { LabeledProgress } from "@/components/dashboard/hr/shared/labeled-progress"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { departmentBreakdown } from "@/components/dashboard/hr/payroll-management/mock-data"

export function DepartmentBreakdownCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Department Breakdown</CardTitle>
        <CardDescription>Payroll distribution by department</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {departmentBreakdown.map((department) => (
            <LabeledProgress
              key={department.name}
              label={department.name}
              display={department.display}
              value={department.share}
            />
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm">
            <p className="font-medium">Total Payroll</p>
            <p className="text-muted-foreground">$875,450.00</p>
          </div>
          <Button variant="outline">View Report</Button>
        </div>
      </CardContent>
    </Card>
  )
}

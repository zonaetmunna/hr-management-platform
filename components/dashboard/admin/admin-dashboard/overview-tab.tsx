import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { AdminDashboardStats } from "@/hooks/use-admin-dashboard-stats"
import { HrPerformanceCard } from "@/components/dashboard/admin/admin-dashboard/hr-performance-card"
import { departmentData } from "@/components/dashboard/admin/admin-dashboard/mock-data"
import { QuickActionsCard } from "@/components/dashboard/admin/admin-dashboard/quick-actions-card"
import { SummaryRow } from "@/components/dashboard/admin/admin-dashboard/summary-row"

const totalEmployees = departmentData.reduce((sum, dept) => sum + dept.employeeCount, 0)

export function OverviewTab({ stats }: { stats: AdminDashboardStats }) {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Department Distribution</CardTitle>
            <CardDescription>Employee count by department</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {departmentData.map((dept) => {
                const percentage = Math.round((dept.employeeCount / totalEmployees) * 100)
                return (
                  <div className="space-y-2" key={dept.id}>
                    <div className="flex items-center justify-between text-sm">
                      <div className="font-medium">{dept.name}</div>
                      <div className="text-muted-foreground">{dept.employeeCount} employees</div>
                    </div>
                    <Progress value={percentage} className="h-2" />
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Leave Statistics</CardTitle>
            <CardDescription>Leave requests and approvals</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <SummaryRow label="Pending Approvals" value={stats.pendingLeaves} />
              <SummaryRow label="Approved This Month" value={87} />
              <SummaryRow label="Rejected This Month" value={12} />
              <SummaryRow label="Average Processing Time" value="1.2 days" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payroll Summary</CardTitle>
            <CardDescription>Current month payroll status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <SummaryRow
                label="Total Payroll Amount"
                value={`$${(stats.totalPayroll / 1000000).toFixed(2)}M`}
              />
              <SummaryRow
                label="Payroll Status"
                value="In Progress"
                valueClassName="text-sm font-medium text-amber-500"
              />
              <SummaryRow
                label="Processing Date"
                value="25th of Month"
                valueClassName="text-sm font-medium"
              />
              <SummaryRow
                label="Next Payroll"
                value="12 days remaining"
                valueClassName="text-sm font-medium"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <QuickActionsCard />
        <HrPerformanceCard />
      </div>
    </>
  )
}

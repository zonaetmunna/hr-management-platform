import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { format } from "date-fns"
import { Calendar, ClipboardList, FileText } from "lucide-react"
import { CardLinkFooter } from "@/components/dashboard/hr/hr-dashboard/card-link-footer"
import { LeaveStatusCard } from "@/components/dashboard/hr/hr-dashboard/leave-status-card"
import { PayrollCard } from "@/components/dashboard/hr/hr-dashboard/payroll-card"
import type { HrDashboardData } from "@/components/dashboard/hr/hr-dashboard/types"

interface OverviewTabProps {
  data: HrDashboardData
  slug: string
}

export function OverviewTab({ data, slug }: OverviewTabProps) {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="md:col-span-4">
          <CardHeader>
            <CardTitle>Department Distribution</CardTitle>
            <CardDescription>Employee count by department</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.departments.map((dept) => (
                <div key={dept.id} className="flex items-center">
                  <div className="w-1/3 font-medium">{dept.name}</div>
                  <div className="w-2/3 flex items-center gap-2">
                    <Progress value={dept.percentage} className="h-2" />
                    <span className="text-sm text-muted-foreground w-12">
                      {dept.employeeCount} ({dept.percentage}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardLinkFooter href={`/${slug}/hr/employees`} label="View Employees" />
        </Card>

        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
            <CardDescription>Next 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.upcomingEvents.map((event) => (
                <div key={event.id} className="flex items-start gap-2">
                  <div className="bg-primary/10 p-2 rounded text-primary">
                    {event.type === "birthday" && <FileText className="h-4 w-4" />}
                    {event.type === "event" && <Calendar className="h-4 w-4" />}
                    {event.type === "review" && <ClipboardList className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">{event.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(event.date), "EEEE, MMMM d")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <LeaveStatusCard leaveStats={data.leaveStats} slug={slug} />
        <PayrollCard payroll={data.payroll} slug={slug} />
      </div>
    </>
  )
}

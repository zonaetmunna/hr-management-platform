import { StatusBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

import { LEAVE_REQUESTS } from "@/components/dashboard/employee/employee-dashboard/mock-data"

export function LeaveRequestsCard() {
  return (
    <Card className="lg:col-span-4">
      <CardHeader>
        <CardTitle>My Leave Requests</CardTitle>
        <CardDescription>Status of your recent leave applications</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {LEAVE_REQUESTS.map(
            ({ type, dates, days, status, tone, icon: Icon, circleClassName, iconClassName }) => (
              <div key={type} className="flex items-center gap-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${circleClassName}`}>
                  <Icon className={`h-5 w-5 ${iconClassName}`} />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{type}</p>
                    <StatusBadge tone={tone}>{status}</StatusBadge>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <p>{dates}</p>
                    <p>{days}</p>
                  </div>
                </div>
              </div>
            ),
          )}
        </div>
        <div className="mt-4 flex justify-end">
          <Button>Apply for Leave</Button>
        </div>
      </CardContent>
    </Card>
  )
}

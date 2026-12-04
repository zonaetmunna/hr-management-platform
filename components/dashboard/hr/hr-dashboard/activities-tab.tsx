import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { format } from "date-fns"
import type { HrDashboardData } from "@/components/dashboard/hr/hr-dashboard/types"

export function ActivitiesTab({ activities }: { activities: HrDashboardData["recentActivities"] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activities</CardTitle>
        <CardDescription>Latest actions in the system</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {activities.map((activity) => (
            <div key={activity.id} className="flex">
              <div className="relative mr-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border bg-muted">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={activity.userAvatar} alt={activity.userName} />
                    <AvatarFallback>{activity.userInitials}</AvatarFallback>
                  </Avatar>
                </div>
                <span className="absolute top-0 right-0 flex h-3 w-3 rounded-full bg-primary"></span>
                <div className="absolute top-10 bottom-0 left-4 w-px -ml-px bg-border"></div>
              </div>
              <div className="flex-1 pb-8">
                <div className="text-sm font-medium">{activity.userName}</div>
                <div className="text-sm text-muted-foreground">{activity.action}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  {format(new Date(activity.timestamp), "MMM d, yyyy • h:mm a")}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

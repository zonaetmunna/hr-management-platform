import { ActivityItem } from "@/components/dashboard/hr/shared/activity-item"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { documentActivities } from "@/components/dashboard/hr/document-management/mock-data"

export function RecentActivityCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Recent document activities</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {documentActivities.map((activity) => (
            <ActivityItem key={activity.title} {...activity} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock } from "lucide-react"

import { UPCOMING_EVENTS } from "@/components/dashboard/employee/employee-dashboard/mock-data"

export function UpcomingEventsCard() {
  return (
    <Card className="lg:col-span-3">
      <CardHeader>
        <CardTitle>Upcoming Events</CardTitle>
        <CardDescription>Important dates and deadlines</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {UPCOMING_EVENTS.map(({ title, when, icon: Icon, circleClassName, iconClassName }) => (
            <div key={title} className="flex items-center gap-4">
              <div className={`flex h-10 w-10 items-center justify-center rounded-full ${circleClassName}`}>
                <Icon className={`h-5 w-5 ${iconClassName}`} />
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium">{title}</p>
                <div className="flex items-center text-xs text-muted-foreground">
                  <Clock className="mr-1 h-3 w-3" />
                  {when}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="outline" size="sm">
            View Calendar
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

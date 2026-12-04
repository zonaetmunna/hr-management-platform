import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getInitials } from "@/lib/format"
import { CheckCircle, XCircle } from "lucide-react"
import { pendingLeaveRequests } from "@/components/dashboard/team-lead/team-lead-dashboard/mock-data"

export function LeaveRequestsCard() {
  return (
    <Card className="lg:col-span-3">
      <CardHeader>
        <CardTitle>Pending Leave Requests</CardTitle>
        <CardDescription>Requests requiring your approval</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {pendingLeaveRequests.map((request) => (
            <div key={request.name} className="flex items-center gap-4">
              <Avatar className="h-10 w-10">
                <AvatarImage src="/placeholder.svg" alt="Avatar" />
                <AvatarFallback>{getInitials(request.name)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{request.name}</p>
                  <span className="text-xs text-muted-foreground">{request.dates}</span>
                </div>
                <p className="text-xs text-muted-foreground">{request.type}</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="sr-only">Approve</span>
                </Button>
                <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                  <XCircle className="h-4 w-4 text-red-500" />
                  <span className="sr-only">Reject</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="outline" size="sm">
            View All Requests
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

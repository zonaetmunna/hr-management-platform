import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { getInitials } from "@/lib/format"
import type { OnboardingEmployee } from "@/components/dashboard/hr/employee-onboarding/mock-data"
import { OnboardingStatusBadge } from "@/components/dashboard/hr/employee-onboarding/onboarding-status-badge"

export function SelectedEmployeeCard({ employee }: { employee: OnboardingEmployee }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4 pb-2">
        <Avatar className="h-12 w-12">
          <AvatarImage src={employee.avatar} alt={employee.name} />
          <AvatarFallback>{getInitials(employee.name)}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle>{employee.name}</CardTitle>
          <CardDescription>
            {employee.position} • {employee.department}
          </CardDescription>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <OnboardingStatusBadge status={employee.status} />
          <Button variant="outline" size="sm">
            Edit
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-sm">
              <p className="text-muted-foreground">Start Date</p>
              <p className="font-medium">{new Date(employee.startDate).toLocaleDateString()}</p>
            </div>
            <div className="text-sm">
              <p className="text-muted-foreground">Current Stage</p>
              <p className="font-medium">{employee.stage}</p>
            </div>
            <div className="text-sm">
              <p className="text-muted-foreground">Progress</p>
              <p className="font-medium">{employee.progress}%</p>
            </div>
          </div>
          <Progress value={employee.progress} className="h-2" />
        </div>
      </CardContent>
    </Card>
  )
}

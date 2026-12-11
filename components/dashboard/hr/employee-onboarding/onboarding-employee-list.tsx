import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { getInitials } from "@/lib/format"
import { ChevronRight, UserPlus } from "lucide-react"
import {
  onboardingEmployees,
  type OnboardingEmployee,
} from "@/components/dashboard/hr/employee-onboarding/mock-data"
import { OnboardingStatusBadge } from "@/components/dashboard/hr/employee-onboarding/onboarding-status-badge"

interface OnboardingEmployeeListProps {
  selectedId: number
  onSelect: (employee: OnboardingEmployee) => void
}

export function OnboardingEmployeeList({ selectedId, onSelect }: OnboardingEmployeeListProps) {
  return (
    <Card className="md:col-span-3">
      <CardHeader>
        <CardTitle>Onboarding Employees</CardTitle>
        <CardDescription>Employees currently in the onboarding process</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <div className="space-y-1">
          {onboardingEmployees.map((employee) => (
            <div
              key={employee.id}
              className={`flex items-center gap-4 p-4 hover:bg-muted/50 cursor-pointer transition-colors ${
                selectedId === employee.id ? "bg-muted" : ""
              }`}
              onClick={() => onSelect(employee)}
            >
              <Avatar className="h-10 w-10">
                <AvatarImage src={employee.avatar} alt={employee.name} />
                <AvatarFallback>{getInitials(employee.name)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{employee.name}</p>
                  <span className="text-xs text-muted-foreground">
                    {new Date(employee.startDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">{employee.position}</p>
                  <OnboardingStatusBadge status={employee.status} />
                </div>
                <Progress value={employee.progress} className="h-1 mt-2" />
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter className="border-t bg-muted/50 p-4">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
              <UserPlus className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="text-sm">
              <p className="font-medium">New Employees</p>
              <p className="text-muted-foreground">This month: 4</p>
            </div>
          </div>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}

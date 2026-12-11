import { ActivityItem } from "@/components/dashboard/hr/shared/activity-item"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  onboardingActivities,
  type OnboardingEmployee,
} from "@/components/dashboard/hr/employee-onboarding/mock-data"

export function OverviewTab({ employee }: { employee: OnboardingEmployee }) {
  const fields = [
    { label: "Full Name", value: employee.name },
    { label: "Position", value: employee.position },
    { label: "Department", value: employee.department },
    { label: "Start Date", value: employee.startDate },
    { label: "Manager", value: "Jane Smith" },
    { label: "Location", value: "Headquarters" },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Onboarding Overview</CardTitle>
        <CardDescription>Key information and progress</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          {fields.map((field) => (
            <div key={field.label} className="space-y-2">
              <Label>{field.label}</Label>
              <Input value={field.value} readOnly />
            </div>
          ))}
        </div>

        <Separator />

        <div className="space-y-2">
          <h3 className="text-sm font-medium">Recent Activities</h3>
          <div className="space-y-4">
            {onboardingActivities.map((activity) => (
              <ActivityItem key={activity.title} {...activity} />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

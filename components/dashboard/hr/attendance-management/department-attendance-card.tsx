import { LabeledProgress } from "@/components/dashboard/hr/shared/labeled-progress"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { departmentAttendance } from "@/components/dashboard/hr/attendance-management/mock-data"

export function DepartmentAttendanceCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Department Attendance</CardTitle>
        <CardDescription>Attendance rate by department</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {departmentAttendance.map((department) => (
            <LabeledProgress
              key={department.name}
              label={department.name}
              display={`${department.rate}%`}
              value={department.rate}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

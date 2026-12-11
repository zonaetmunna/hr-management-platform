import { IconListItem } from "@/components/dashboard/hr/shared/icon-list-item"
import { SummaryFooter } from "@/components/dashboard/hr/shared/summary-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Clock } from "lucide-react"
import { checklistItems } from "@/components/dashboard/hr/employee-onboarding/mock-data"

export function ChecklistTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Onboarding Checklist</CardTitle>
        <CardDescription>Track onboarding tasks and progress</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {checklistItems.map((item) => (
            <IconListItem
              key={item.id}
              icon={item.completed ? CheckCircle : Clock}
              circleClassName={
                item.completed ? "bg-green-100 dark:bg-green-900/20" : "bg-gray-100 dark:bg-gray-800"
              }
              iconClassName={item.completed ? "text-green-600" : "text-gray-500"}
              title={item.title}
              subtitle={item.completed ? "Completed" : "Pending"}
              action={
                <Button variant="outline" size="sm" disabled={item.completed}>
                  {item.completed ? "Completed" : "Mark Complete"}
                </Button>
              }
            />
          ))}
        </div>
      </CardContent>
      <SummaryFooter
        title="Overall Progress"
        description={
          <>
            {checklistItems.filter((item) => item.completed).length} of {checklistItems.length} tasks
            completed
          </>
        }
        action={<Button>Update Progress</Button>}
      />
    </Card>
  )
}

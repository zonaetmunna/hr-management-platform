import { IconListItem } from "@/components/dashboard/hr/shared/icon-list-item"
import { SummaryFooter } from "@/components/dashboard/hr/shared/summary-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload } from "lucide-react"
import { requiredDocuments } from "@/components/dashboard/hr/employee-onboarding/mock-data"

export function DocumentsTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Required Documents</CardTitle>
        <CardDescription>Track document submission status</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {requiredDocuments.map(({ action, ...document }) => (
            <IconListItem
              key={document.title}
              {...document}
              action={
                <Button variant="outline" size="sm">
                  {action}
                </Button>
              }
            />
          ))}
        </div>
      </CardContent>
      <SummaryFooter
        title="Document Status"
        description="2 of 5 documents submitted"
        action={
          <Button>
            <Upload className="mr-2 h-4 w-4" />
            Upload All
          </Button>
        }
      />
    </Card>
  )
}

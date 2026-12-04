import { SummaryFooter } from "@/components/dashboard/hr/shared/summary-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { onboardingTemplates } from "@/components/dashboard/hr/employee-onboarding/mock-data"

export function OnboardingTemplatesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Onboarding Templates</CardTitle>
        <CardDescription>Standardized onboarding processes for different roles</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-3">
          {onboardingTemplates.map(({ title, description, summary, icon: Icon }) => (
            <div key={title} className="rounded-md border p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-sm font-medium">{title}</h3>
                  <p className="text-xs text-muted-foreground">{description}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{summary}</span>
                <Button variant="outline" size="sm">
                  View
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
      <SummaryFooter
        title="Custom Templates"
        description="Create role-specific onboarding processes"
        action={<Button variant="outline">Create Template</Button>}
      />
    </Card>
  )
}

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { projects } from "@/components/dashboard/team-lead/team-lead-dashboard/mock-data"

export function ProjectStatusCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Status</CardTitle>
        <CardDescription>Current projects and deadlines</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {projects.map((project) => (
            <div key={project.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium">{project.name}</div>
                <div className="text-xs text-muted-foreground">Due: {project.due}</div>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div>Progress</div>
                <div>{project.progress}%</div>
              </div>
              <Progress value={project.progress} className="h-2" />
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="outline" size="sm">
            View All Projects
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

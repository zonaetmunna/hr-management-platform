import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { SystemStatus } from "@/components/dashboard/admin/admin-dashboard/mock-data"

export function SystemTab({ systemStatus }: { systemStatus: SystemStatus }) {
  const usage = [
    { label: "CPU Usage", value: systemStatus.cpu },
    { label: "Memory Usage", value: systemStatus.memory },
    { label: "Storage Usage", value: systemStatus.storage },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>System Health</CardTitle>
        <CardDescription>Current server and database status</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {usage.map((item) => (
            <div key={item.label} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="font-medium">{item.label}</div>
                <div className="text-muted-foreground">{item.value}%</div>
              </div>
              <Progress value={item.value} className="h-2" />
            </div>
          ))}
          <div className="pt-4 border-t">
            <h3 className="font-medium mb-2">System Information</h3>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Environment:</span>
                <span>Production</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Backup:</span>
                <span>{systemStatus.lastBackup}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Version:</span>
                <span>1.5.2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Database:</span>
                <span className="flex items-center">
                  <span className="h-2 w-2 rounded-full bg-green-500 mr-2"></span>
                  Healthy
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

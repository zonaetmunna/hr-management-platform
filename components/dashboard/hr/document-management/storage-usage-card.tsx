import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { storageBreakdown } from "@/components/dashboard/hr/document-management/mock-data"

export function StorageUsageCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Storage Usage</CardTitle>
        <CardDescription>Document storage statistics</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium">Total Storage</div>
            <div className="text-sm font-medium">245.8 MB / 5 GB</div>
          </div>
          <div className="h-2 w-full rounded-full bg-muted">
            <div className="h-full w-[5%] rounded-full bg-primary"></div>
          </div>

          <div className="space-y-2">
            {storageBreakdown.map((item) => (
              <div key={item.label} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className={`h-3 w-3 rounded-full ${item.dotClassName}`}></div>
                  <span>{item.label}</span>
                </div>
                <span>{item.size}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

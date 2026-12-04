import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"

interface FileListCardProps {
  title: string
  description: string
  icon: LucideIcon
  circleClassName: string
  iconClassName: string
  items: { title: string; subtitle: string }[]
  actionLabel: string
}

export function FileListCard({
  title,
  description,
  icon: Icon,
  circleClassName,
  iconClassName,
  items,
  actionLabel,
}: FileListCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.title} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full ${circleClassName}`}>
                  <Icon className={`h-4 w-4 ${iconClassName}`} />
                </div>
                <div>
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.subtitle}</p>
                </div>
              </div>
              <Button variant="outline" size="sm">
                View
              </Button>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="outline" size="sm">
            {actionLabel}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

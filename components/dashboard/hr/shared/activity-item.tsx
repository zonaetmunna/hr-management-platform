import type { LucideIcon } from "lucide-react"

interface ActivityItemProps {
  icon: LucideIcon
  circleClassName: string
  iconClassName: string
  title: string
  description?: string
  time: string
}

export function ActivityItem({
  icon: Icon,
  circleClassName,
  iconClassName,
  title,
  description,
  time,
}: ActivityItemProps) {
  return (
    <div className="flex items-start gap-4">
      <div className={`mt-0.5 rounded-full p-1 ${circleClassName}`}>
        <Icon className={`h-4 w-4 ${iconClassName}`} />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium">{title}</p>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
        <p className="text-xs text-muted-foreground">{time}</p>
      </div>
    </div>
  )
}

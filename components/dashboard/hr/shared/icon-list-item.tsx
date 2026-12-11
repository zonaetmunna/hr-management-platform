import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

interface IconListItemProps {
  icon: LucideIcon
  circleClassName: string
  iconClassName: string
  title: string
  subtitle: string
  action: ReactNode
}

export function IconListItem({
  icon: Icon,
  circleClassName,
  iconClassName,
  title,
  subtitle,
  action,
}: IconListItemProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className={`flex h-8 w-8 items-center justify-center rounded-full ${circleClassName}`}>
          <Icon className={`h-4 w-4 ${iconClassName}`} />
        </div>
        <div>
          <p className="text-sm font-medium">{title}</p>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      {action}
    </div>
  )
}

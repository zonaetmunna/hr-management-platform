import type { LucideIcon } from "lucide-react"

interface TrendNoteProps {
  icon: LucideIcon
  className: string
  change: string
  label: string
}

export function TrendNote({ icon: Icon, className, change, label }: TrendNoteProps) {
  return (
    <p className="text-xs text-muted-foreground flex items-center">
      <span className={`${className} flex items-center mr-1`}>
        <Icon className="h-3 w-3 mr-1" /> {change}
      </span>
      {label}
    </p>
  )
}

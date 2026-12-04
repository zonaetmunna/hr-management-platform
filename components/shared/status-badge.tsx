import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

export type StatusTone = "success" | "danger" | "warning" | "info" | "neutral"

const TONE_CLASSES: Record<StatusTone, string> = {
  success: "text-green-600 bg-green-50 dark:bg-green-900/20",
  danger: "text-red-600 bg-red-50 dark:bg-red-900/20",
  warning: "text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20",
  info: "text-blue-600 bg-blue-50 dark:bg-blue-900/20",
  neutral: "",
}

interface StatusBadgeProps {
  tone?: StatusTone
  icon?: LucideIcon
  className?: string
  children: ReactNode
}

export function StatusBadge({ tone = "neutral", icon: Icon, className, children }: StatusBadgeProps) {
  return (
    <Badge variant="outline" className={cn(TONE_CLASSES[tone], className)}>
      {Icon && <Icon className="mr-1 h-3 w-3" />}
      {children}
    </Badge>
  )
}

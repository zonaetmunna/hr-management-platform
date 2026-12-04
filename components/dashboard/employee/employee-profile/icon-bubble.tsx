import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

export function IconBubble({ icon: Icon, className }: { icon: LucideIcon; className: string }) {
  return (
    <div className={cn("rounded-full p-1.5", className)}>
      <Icon className="h-4 w-4 text-primary dark:text-sidebar-primary-foreground" />
    </div>
  )
}

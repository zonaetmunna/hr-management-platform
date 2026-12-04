import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

import { IconBubble } from "@/components/dashboard/employee/employee-profile/icon-bubble"

interface ProfileSectionCardProps {
  title: string
  description: string
  children: ReactNode
}

export function ProfileSectionCard({ title, description, children }: ProfileSectionCardProps) {
  return (
    <Card className="dark:border-border/30 dark:shadow-md dark:shadow-sidebar-primary/5">
      <CardHeader className="dark:bg-card/80">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="dark:bg-card/60">{children}</CardContent>
    </Card>
  )
}

interface ProfileHistoryItemProps {
  title: string
  icon: LucideIcon
  subtitle: string
  detail: string
}

export function ProfileHistoryItem({ title, icon, subtitle, detail }: ProfileHistoryItemProps) {
  return (
    <div className="space-y-1 p-3 rounded-lg bg-primary/5 dark:bg-sidebar-primary/10">
      <h4 className="text-base font-semibold">{title}</h4>
      <div className="flex items-center gap-2">
        <IconBubble icon={icon} className="bg-primary/10 dark:bg-sidebar-primary/20" />
        <span className="text-sm text-muted-foreground">{subtitle}</span>
      </div>
      <div className="text-sm text-muted-foreground">{detail}</div>
    </div>
  )
}

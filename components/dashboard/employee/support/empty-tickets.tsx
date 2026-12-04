import { Card, CardContent } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"

interface EmptyTicketsProps {
  icon: LucideIcon
  iconClassName: string
  message: string
}

export function EmptyTickets({ icon: Icon, iconClassName, message }: EmptyTicketsProps) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center py-8">
        <Icon className={`h-8 w-8 ${iconClassName} mb-4`} />
        <p className="text-center text-muted-foreground">{message}</p>
      </CardContent>
    </Card>
  )
}

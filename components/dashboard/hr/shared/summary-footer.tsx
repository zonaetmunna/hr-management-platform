import { CardFooter } from "@/components/ui/card"
import type { ReactNode } from "react"

interface SummaryFooterProps {
  title: string
  description: ReactNode
  action: ReactNode
}

export function SummaryFooter({ title, description, action }: SummaryFooterProps) {
  return (
    <CardFooter className="border-t bg-muted/50 p-4">
      <div className="flex w-full items-center justify-between">
        <div className="text-sm">
          <p className="font-medium">{title}</p>
          <p className="text-muted-foreground">{description}</p>
        </div>
        {action}
      </div>
    </CardFooter>
  )
}

import { Button } from "@/components/ui/button"

interface ListFooterProps {
  count: number
  noun: string
}

export function ListFooter({ count, noun }: ListFooterProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="text-sm text-muted-foreground">
        Showing <strong>{count}</strong> of <strong>{count}</strong> {noun}
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" disabled>
          Previous
        </Button>
        <Button variant="outline" size="sm" disabled>
          Next
        </Button>
      </div>
    </div>
  )
}

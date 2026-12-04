import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Download, Filter, Search } from "lucide-react"
import type { ReactNode } from "react"

interface TableToolbarProps {
  searchPlaceholder: string
  // Extra controls: children go before the Filter and Export buttons, actions after them.
  children?: ReactNode
  actions?: ReactNode
}

export function TableToolbar({ searchPlaceholder, children, actions }: TableToolbarProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 w-full max-w-sm">
        <Search className="h-4 w-4 text-muted-foreground" />
        <Input placeholder={searchPlaceholder} />
      </div>
      <div className="flex items-center gap-2">
        {children}
        <Button variant="outline" size="sm">
          <Filter className="mr-2 h-4 w-4" />
          Filter
        </Button>
        <Button variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
        {actions}
      </div>
    </div>
  )
}

import { StatCard } from "@/components/shared/stat-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Clock, MessageSquare } from "lucide-react"
import { activeTickets, resolvedTickets } from "@/components/dashboard/employee/support/mock-data"

export function SupportStatCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Active Tickets" icon={Clock} value={activeTickets.length} />
      <StatCard title="Resolved Tickets" icon={CheckCircle} value={resolvedTickets.length} />
      <Card className="col-span-2">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Quick Contact</CardTitle>
          <MessageSquare className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-2">
          <Button variant="outline" className="w-full">
            IT Support
          </Button>
          <Button variant="outline" className="w-full">
            HR Department
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

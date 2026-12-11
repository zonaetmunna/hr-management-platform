import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate } from "@/lib/format"
import type { Ticket } from "@/components/dashboard/employee/support/mock-data"
import {
  getTicketPriorityClasses,
  getTicketStatusClasses,
} from "@/components/dashboard/employee/support/ticket-classes"

export function TicketCard({ ticket }: { ticket: Ticket }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="flex items-center">
              {ticket.id}: {ticket.title}
            </CardTitle>
            <CardDescription>
              {ticket.department} • Created on {formatDate(ticket.createdAt)}
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Badge className={getTicketStatusClasses(ticket.status)}>{ticket.status}</Badge>
            <Badge className={getTicketPriorityClasses(ticket.priority)}>{ticket.priority}</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">{ticket.description}</p>

        {ticket.messages && ticket.messages.length > 0 && (
          <div className="border rounded-md p-3 mt-4 space-y-3">
            <h4 className="font-medium text-sm">Latest Updates</h4>
            {ticket.messages.map((message, index) => (
              <div key={index} className="text-sm border-t pt-2 first:border-t-0 first:pt-0">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{message.user}</span>
                  <span className="text-xs text-muted-foreground">{formatDate(message.timestamp)}</span>
                </div>
                <p className="mt-1">{message.content}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="ghost">View Details</Button>
        {ticket.status !== "Resolved" && <Button>Reply</Button>}
      </CardFooter>
    </Card>
  )
}

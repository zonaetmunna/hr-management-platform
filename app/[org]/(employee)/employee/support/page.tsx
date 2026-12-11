import { CreateTicketTab } from "@/components/dashboard/employee/support/create-ticket-tab"
import { EmptyTickets } from "@/components/dashboard/employee/support/empty-tickets"
import { KnowledgeBaseTab } from "@/components/dashboard/employee/support/knowledge-base-tab"
import { activeTickets, resolvedTickets, tickets } from "@/components/dashboard/employee/support/mock-data"
import { SupportStatCards } from "@/components/dashboard/employee/support/support-stat-cards"
import { TicketCard } from "@/components/dashboard/employee/support/ticket-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, LifeBuoy, Plus, Search } from "lucide-react"

export default function EmployeeSupportPage() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Support Center</h2>
        <p className="text-muted-foreground">
          Get help with technical issues, HR questions, or facilities requests.
        </p>
      </div>

      <SupportStatCards />

      <div className="flex justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input type="search" placeholder="Search tickets..." className="w-full pl-8" />
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Create New Ticket
        </Button>
      </div>

      <Tabs defaultValue="active">
        <TabsList>
          <TabsTrigger value="active">Active Tickets</TabsTrigger>
          <TabsTrigger value="all">All Tickets</TabsTrigger>
          <TabsTrigger value="resolved">Resolved</TabsTrigger>
          <TabsTrigger value="create">Create Ticket</TabsTrigger>
          <TabsTrigger value="knowledge">Knowledge Base</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4 mt-4">
          {activeTickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
          {activeTickets.length === 0 && (
            <EmptyTickets
              icon={CheckCircle}
              iconClassName="text-green-500"
              message="You have no active tickets!"
            />
          )}
        </TabsContent>

        <TabsContent value="all" className="space-y-4 mt-4">
          {tickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
        </TabsContent>

        <TabsContent value="resolved" className="space-y-4 mt-4">
          {resolvedTickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
          {resolvedTickets.length === 0 && (
            <EmptyTickets
              icon={LifeBuoy}
              iconClassName="text-muted-foreground"
              message="No resolved tickets found"
            />
          )}
        </TabsContent>

        <TabsContent value="create" className="mt-4">
          <CreateTicketTab />
        </TabsContent>

        <TabsContent value="knowledge" className="space-y-4 mt-4">
          <KnowledgeBaseTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}

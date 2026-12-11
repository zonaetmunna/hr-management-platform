import { StatCard } from "@/components/shared/stat-card"
import type { AdminDashboardStats } from "@/hooks/use-admin-dashboard-stats"
import { Building2, Calendar, CreditCard, Users } from "lucide-react"

export function AdminStatCards({ stats }: { stats: AdminDashboardStats }) {
  const cards = [
    { title: "Total Users", icon: Users, value: stats.totalUsers, note: "Across all departments" },
    {
      title: "Departments",
      icon: Building2,
      value: stats.totalDepartments,
      note: "Active company departments",
    },
    { title: "Pending Leaves", icon: Calendar, value: stats.pendingLeaves, note: "Awaiting approval" },
    {
      title: "Total Payroll",
      icon: CreditCard,
      value: `$${stats.totalPayroll.toLocaleString()}`,
      note: "Monthly payment projection",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <StatCard key={card.title} title={card.title} icon={card.icon} value={card.value}>
          <p className="text-xs text-muted-foreground mt-1">{card.note}</p>
        </StatCard>
      ))}
    </div>
  )
}

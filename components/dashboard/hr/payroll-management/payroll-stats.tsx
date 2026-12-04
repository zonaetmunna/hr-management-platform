import { StatCard } from "@/components/shared/stat-card"
import { TrendNote } from "@/components/shared/trend-note"
import { ArrowUpRight, BarChart3, CreditCard, DollarSign, Users } from "lucide-react"

export function PayrollStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Total Payroll" icon={DollarSign} value="$875,450.00">
        <TrendNote icon={ArrowUpRight} className="text-green-500" change="1.5%" label="from last month" />
      </StatCard>
      <StatCard title="Employees" icon={Users} value="125">
        <TrendNote icon={ArrowUpRight} className="text-green-500" change="3" label="from last month" />
      </StatCard>
      <StatCard title="Average Salary" icon={BarChart3} value="$7,003.60">
        <TrendNote icon={ArrowUpRight} className="text-green-500" change="0.8%" label="from last month" />
      </StatCard>
      <StatCard
        title="Payroll Status"
        icon={CreditCard}
        value="In Progress"
        description="Next payment: April 30, 2023"
      />
    </div>
  )
}

import { StatCard } from "@/components/shared/stat-card"
import { TrendNote } from "@/components/shared/trend-note"
import { AlertTriangle, ArrowDownRight, ArrowUpRight, CheckCircle, Clock, XCircle } from "lucide-react"

export function AttendanceStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Present" icon={CheckCircle} iconClassName="text-green-500" value="156">
        <TrendNote icon={ArrowUpRight} className="text-green-500" change="3%" label="from yesterday" />
      </StatCard>
      <StatCard title="Absent" icon={XCircle} iconClassName="text-red-500" value="12">
        <TrendNote icon={ArrowUpRight} className="text-red-500" change="2" label="from yesterday" />
      </StatCard>
      <StatCard title="Late" icon={Clock} iconClassName="text-amber-500" value="8">
        <TrendNote icon={ArrowDownRight} className="text-green-500" change="5%" label="from yesterday" />
      </StatCard>
      <StatCard title="On Leave" icon={AlertTriangle} iconClassName="text-blue-500" value="24">
        <TrendNote icon={ArrowUpRight} className="text-amber-500" change="3" label="from yesterday" />
      </StatCard>
    </div>
  )
}

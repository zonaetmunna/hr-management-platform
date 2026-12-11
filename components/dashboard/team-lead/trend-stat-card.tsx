import { StatCard } from "@/components/shared/stat-card"
import { TrendNote } from "@/components/shared/trend-note"
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react"

export interface TrendStat {
  title: string
  icon: LucideIcon
  iconClassName?: string
  value: string
  direction: "up" | "down"
  change: string
  changeClassName: string
  label: string
}

export function TrendStatCard({
  title,
  icon,
  iconClassName,
  value,
  direction,
  change,
  changeClassName,
  label,
}: TrendStat) {
  const Arrow = direction === "up" ? ArrowUpRight : ArrowDownRight

  return (
    <StatCard title={title} icon={icon} iconClassName={iconClassName} value={value}>
      <TrendNote icon={Arrow} className={changeClassName} change={change} label={label} />
    </StatCard>
  )
}

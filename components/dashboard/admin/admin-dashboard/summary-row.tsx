import type { ReactNode } from "react"

interface SummaryRowProps {
  label: string
  value: ReactNode
  valueClassName?: string
}

export function SummaryRow({ label, value, valueClassName = "text-2xl font-bold" }: SummaryRowProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="text-sm font-medium">{label}</div>
      <div className={valueClassName}>{value}</div>
    </div>
  )
}

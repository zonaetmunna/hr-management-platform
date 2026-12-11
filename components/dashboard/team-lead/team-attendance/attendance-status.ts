import { CheckCircle, Clock, XCircle, type LucideIcon } from "lucide-react"

interface StatusStyle {
  icon: LucideIcon
  className: string
}

const LATE_STYLE: StatusStyle = { icon: Clock, className: "text-amber-500" }

const STATUS_STYLES: Record<string, StatusStyle> = {
  Present: { icon: CheckCircle, className: "text-green-500" },
  Absent: { icon: XCircle, className: "text-red-500" },
}

// Anything that is not Present or Absent is shown as late.
export function getStatusStyle(status: string) {
  return STATUS_STYLES[status] ?? LATE_STYLE
}

export const STATUS_FILTER_OPTIONS: ({ value: string; label: string } & Partial<StatusStyle>)[] = [
  { value: "all", label: "All Status" },
  { value: "present", label: "Present", ...STATUS_STYLES.Present },
  { value: "absent", label: "Absent", ...STATUS_STYLES.Absent },
  { value: "late", label: "Late", ...LATE_STYLE },
]

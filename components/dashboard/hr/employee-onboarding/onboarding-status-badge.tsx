import { Badge } from "@/components/ui/badge"

const STATUS_CLASSES: Record<string, string> = {
  Completed: "border-green-500 text-green-500",
  "In Progress": "border-blue-500 text-blue-500",
}

export function OnboardingStatusBadge({ status }: { status: string }) {
  return (
    <Badge variant="outline" className={STATUS_CLASSES[status] ?? "border-gray-500 text-gray-500"}>
      {status}
    </Badge>
  )
}

import { Progress } from "@/components/ui/progress"

interface LabeledProgressProps {
  label: string
  display: string
  value: number
}

export function LabeledProgress({ label, display, value }: LabeledProgressProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <div className="font-medium">{label}</div>
        <div className="text-muted-foreground">{display}</div>
      </div>
      <Progress value={value} className="h-2" />
    </div>
  )
}

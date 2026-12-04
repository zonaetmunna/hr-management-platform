import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3 } from "lucide-react"

interface AttendanceChartCardProps {
  title: string
  description: string
  placeholder: string
}

export function AttendanceChartCard({ title, description, placeholder }: AttendanceChartCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="h-[400px] flex items-center justify-center">
        <BarChart3 className="h-16 w-16 text-muted-foreground" />
        <span className="ml-4 text-muted-foreground">{placeholder}</span>
      </CardContent>
    </Card>
  )
}

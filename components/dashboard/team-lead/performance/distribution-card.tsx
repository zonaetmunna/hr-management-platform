import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface DistributionRow {
  label: string
  dotClassName: string
  count: number
}

export function DistributionCard({
  title,
  total,
  rows,
}: {
  title: string
  total: number
  rows: DistributionRow[]
}) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {rows.map(({ label, dotClassName, count }) => (
            <div key={label} className="flex justify-between text-sm">
              <span className="flex items-center">
                <span className={`h-3 w-3 rounded-full ${dotClassName} mr-2`}></span>
                {label}
              </span>
              <span>
                {count} ({Math.round((count / total) * 100)}%)
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

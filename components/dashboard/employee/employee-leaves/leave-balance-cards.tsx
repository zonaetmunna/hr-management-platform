import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

import type { LeaveBalances } from "@/components/dashboard/employee/employee-leaves/types"

const BALANCE_CARDS = [
  { key: "annual", title: "Annual Leave", description: "Your annual leave balance" },
  { key: "sick", title: "Sick Leave", description: "Your sick leave balance" },
  { key: "personal", title: "Personal Leave", description: "Your personal leave balance" },
] as const

export function LeaveBalanceCards({ balances }: { balances: LeaveBalances }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {BALANCE_CARDS.map(({ key, title, description }) => (
        <Card key={key}>
          <CardHeader className="pb-2">
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {balances[key].remaining} days
            </div>
            <p className="text-sm text-muted-foreground">
              Remaining from {balances[key].total} days allowance
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

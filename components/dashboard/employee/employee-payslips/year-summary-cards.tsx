import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency } from "@/lib/format"

import type { YearSummary } from "@/components/dashboard/employee/employee-payslips/types"

export function YearSummaryCards({ year, summary }: { year: string; summary: YearSummary }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle>Total Earnings</CardTitle>
          <CardDescription>Gross earnings for {year}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{formatCurrency(summary.totalEarnings)}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardTitle>Total Deductions</CardTitle>
          <CardDescription>All deductions for {year}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{formatCurrency(summary.totalDeductions)}</div>
          <div className="mt-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tax</span>
              <span>{formatCurrency(summary.taxPaid)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Insurance</span>
              <span>{formatCurrency(summary.insurancePaid)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Pension</span>
              <span>{formatCurrency(summary.pensionPaid)}</span>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardTitle>Net Pay</CardTitle>
          <CardDescription>Total received for {year}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{formatCurrency(summary.totalNetPay)}</div>
        </CardContent>
      </Card>
    </div>
  )
}

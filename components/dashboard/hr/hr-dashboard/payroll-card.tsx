import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { format } from "date-fns"
import { BarChart2, Calendar, CreditCard, Users } from "lucide-react"
import { CardLinkFooter } from "@/components/dashboard/hr/hr-dashboard/card-link-footer"
import type { HrDashboardData } from "@/components/dashboard/hr/hr-dashboard/types"

interface PayrollCardProps {
  payroll: HrDashboardData["payroll"]
  slug: string
}

export function PayrollCard({ payroll, slug }: PayrollCardProps) {
  const rows = [
    {
      label: "Total Amount",
      icon: CreditCard,
      value: `$${payroll.totalAmount.toLocaleString()}`,
      valueClassName: "font-bold",
    },
    { label: "Employees", icon: Users, value: payroll.employeeCount, valueClassName: "font-medium" },
    {
      label: "Average Salary",
      icon: BarChart2,
      value: `$${payroll.averageSalary.toLocaleString()}`,
      valueClassName: "font-medium",
    },
    {
      label: "Payment Date",
      icon: Calendar,
      value: format(new Date(payroll.paymentDate), "MMMM d, yyyy"),
      valueClassName: "font-medium",
    },
  ]

  return (
    <Card className="md:col-span-4">
      <CardHeader>
        <CardTitle>Current Payroll</CardTitle>
        <CardDescription>For {format(new Date(), "MMMM yyyy")}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {rows.map(({ label, icon: Icon, value, valueClassName }) => (
            <div key={label} className="flex items-center justify-between">
              <div className="flex items-center">
                <Icon className="mr-2 h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{label}</p>
                </div>
              </div>
              <p className={valueClassName}>{value}</p>
            </div>
          ))}
        </div>
      </CardContent>
      <CardLinkFooter href={`/${slug}/hr/payroll`} label="Manage Payroll" />
    </Card>
  )
}

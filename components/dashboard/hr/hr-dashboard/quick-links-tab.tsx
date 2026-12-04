import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, Calendar, Clock, CreditCard, UserPlus, Users } from "lucide-react"
import Link from "next/link"

const QUICK_LINK_GROUPS = [
  {
    title: "Employee Management",
    description: "Manage employee information",
    links: [
      { label: "View All Employees", icon: Users, href: "/hr/employees" },
      { label: "Onboard New Employee", icon: UserPlus, href: "/hr/onboarding" },
    ],
  },
  {
    title: "Leave Management",
    description: "Manage employee leaves",
    links: [
      { label: "View Leave Requests", icon: Calendar, href: "/hr/leaves" },
      { label: "Pending Approvals", icon: AlertCircle, href: "/hr/leaves?filter=pending" },
    ],
  },
  {
    title: "Attendance & Payroll",
    description: "Track attendance and process payroll",
    links: [
      { label: "View Attendance", icon: Clock, href: "/hr/attendance" },
      { label: "Process Payroll", icon: CreditCard, href: "/hr/payroll" },
    ],
  },
]

export function QuickLinksTab({ slug }: { slug: string }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {QUICK_LINK_GROUPS.map((group) => (
        <Card key={group.title}>
          <CardHeader>
            <CardTitle>{group.title}</CardTitle>
            <CardDescription>{group.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {group.links.map(({ label, icon: Icon, href }) => (
              <Button key={href} variant="outline" className="w-full justify-start" asChild>
                <Link href={`/${slug}${href}`}>
                  <Icon className="mr-2 h-4 w-4" />
                  {label}
                </Link>
              </Button>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

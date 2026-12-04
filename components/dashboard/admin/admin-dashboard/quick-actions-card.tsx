"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useCurrentTenant } from "@/components/tenant/tenant-provider"
import { Building2, Calendar, CreditCard, UserPlus } from "lucide-react"
import { useRouter } from "next/navigation"

const QUICK_ACTIONS = [
  { label: "Add User", icon: UserPlus, href: "/admin/users?new=true" },
  { label: "Add Department", icon: Building2, href: "/admin/departments?new=true" },
  { label: "Set Holiday", icon: Calendar, href: "/admin/leave-policies?action=holiday" },
  { label: "Run Payroll", icon: CreditCard, href: "/admin/salary-structures?action=run" },
]

export function QuickActionsCard() {
  const { slug } = useCurrentTenant()
  const router = useRouter()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Common administrative tasks</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {QUICK_ACTIONS.map(({ label, icon: Icon, href }) => (
            <Button
              key={label}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center"
              onClick={() => router.push(`/${slug}${href}`)}
            >
              <Icon className="h-5 w-5 mb-1" />
              <span>{label}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

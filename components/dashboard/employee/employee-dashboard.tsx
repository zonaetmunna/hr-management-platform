"use client"

import { CreditCard, FileCheck } from "lucide-react"

import { StatCard } from "@/components/shared/stat-card"

import { FileListCard } from "@/components/dashboard/employee/employee-dashboard/file-list-card"
import { GoalsCard } from "@/components/dashboard/employee/employee-dashboard/goals-card"
import { LeaveRequestsCard } from "@/components/dashboard/employee/employee-dashboard/leave-requests-card"
import {
  DOCUMENTS,
  RECENT_PAYSLIPS,
  STATS,
} from "@/components/dashboard/employee/employee-dashboard/mock-data"
import { UpcomingEventsCard } from "@/components/dashboard/employee/employee-dashboard/upcoming-events-card"

export function EmployeeDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Employee Dashboard</h2>
        <p className="text-muted-foreground">Welcome back, John! Here&apos;s your personal dashboard.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <LeaveRequestsCard />
        <UpcomingEventsCard />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <GoalsCard />
        <FileListCard
          title="Recent Payslips"
          description="Your recent salary payments"
          icon={CreditCard}
          circleClassName="bg-blue-100 dark:bg-blue-900/20"
          iconClassName="text-blue-600"
          items={RECENT_PAYSLIPS}
          actionLabel="All Payslips"
        />
        <FileListCard
          title="Documents"
          description="Your important documents"
          icon={FileCheck}
          circleClassName="bg-amber-100 dark:bg-amber-900/20"
          iconClassName="text-amber-600"
          items={DOCUMENTS}
          actionLabel="Upload Document"
        />
      </div>
    </div>
  )
}

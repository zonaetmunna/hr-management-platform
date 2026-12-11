"use client"

import { DatePickerButton } from "@/components/dashboard/hr/shared/date-picker-button"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { usePayrollFilters } from "@/hooks/use-payroll-filters"
import { DollarSign } from "lucide-react"
import { useState } from "react"
import { CurrentPayrollTab } from "@/components/dashboard/hr/payroll-management/current-payroll-tab"
import { DepartmentBreakdownCard } from "@/components/dashboard/hr/payroll-management/department-breakdown-card"
import { payrollData } from "@/components/dashboard/hr/payroll-management/mock-data"
import { PayrollHistoryTab } from "@/components/dashboard/hr/payroll-management/payroll-history-tab"
import { PayrollProgressCard } from "@/components/dashboard/hr/payroll-management/payroll-progress-card"
import { PayrollStats } from "@/components/dashboard/hr/payroll-management/payroll-stats"

export function PayrollManagement() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const { department, setDepartment, payrollStatus, setPayrollStatus, filteredPayroll } =
    usePayrollFilters(payrollData)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Payroll Management</h2>
          <p className="text-muted-foreground">Manage and process employee payroll.</p>
        </div>
        <div className="flex items-center gap-2">
          <DatePickerButton
            date={date}
            onSelect={setDate}
            dateFormat="MMMM yyyy"
            placeholder="Select month"
          />
          <Button>
            <DollarSign className="mr-2 h-4 w-4" />
            Run Payroll
          </Button>
        </div>
      </div>

      <PayrollStats />

      <Tabs defaultValue="current" className="space-y-4">
        <TabsList>
          <TabsTrigger value="current">Current Payroll</TabsTrigger>
          <TabsTrigger value="history">Payroll History</TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="space-y-4">
          <CurrentPayrollTab
            department={department}
            onDepartmentChange={setDepartment}
            payrollStatus={payrollStatus}
            onPayrollStatusChange={setPayrollStatus}
            records={filteredPayroll}
            totalCount={payrollData.length}
          />
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <PayrollHistoryTab />
        </TabsContent>
      </Tabs>

      <div className="grid gap-4 md:grid-cols-2">
        <PayrollProgressCard />
        <DepartmentBreakdownCard />
      </div>
    </div>
  )
}

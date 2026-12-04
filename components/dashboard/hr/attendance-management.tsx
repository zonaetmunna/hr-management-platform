"use client"

import { DatePickerButton } from "@/components/dashboard/hr/shared/date-picker-button"
import { TableToolbar } from "@/components/shared/table-toolbar"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"
import { AttendanceChartCard } from "@/components/dashboard/hr/attendance-management/attendance-chart-card"
import { AttendanceStats } from "@/components/dashboard/hr/attendance-management/attendance-stats"
import { AttendanceTable } from "@/components/dashboard/hr/attendance-management/attendance-table"
import { DepartmentAttendanceCard } from "@/components/dashboard/hr/attendance-management/department-attendance-card"

export function AttendanceManagement() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [department, setDepartment] = useState<string>("all")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Attendance Management</h2>
          <p className="text-muted-foreground">Track and manage employee attendance records.</p>
        </div>
        <div className="flex items-center gap-2">
          <DatePickerButton date={date} onSelect={setDate} dateFormat="PPP" placeholder="Pick a date" />
          <Button>Generate Report</Button>
        </div>
      </div>

      <AttendanceStats />

      <Tabs defaultValue="daily" className="space-y-4">
        <TabsList>
          <TabsTrigger value="daily">Daily</TabsTrigger>
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
        </TabsList>

        <TabsContent value="daily" className="space-y-4">
          <TableToolbar searchPlaceholder="Search employees...">
            <Select value={department} onValueChange={setDepartment}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="engineering">Engineering</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="hr">Human Resources</SelectItem>
              </SelectContent>
            </Select>
          </TableToolbar>
          <AttendanceTable />
        </TabsContent>

        <TabsContent value="weekly" className="space-y-4">
          <AttendanceChartCard
            title="Weekly Attendance Overview"
            description="Attendance statistics for the current week"
            placeholder="Weekly attendance chart visualization"
          />
        </TabsContent>

        <TabsContent value="monthly" className="space-y-4">
          <AttendanceChartCard
            title="Monthly Attendance Trends"
            description="Attendance statistics for the current month"
            placeholder="Monthly attendance chart visualization"
          />
        </TabsContent>
      </Tabs>

      <DepartmentAttendanceCard />
    </div>
  )
}

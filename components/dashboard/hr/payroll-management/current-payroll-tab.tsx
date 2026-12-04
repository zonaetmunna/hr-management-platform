import { TableToolbar } from "@/components/shared/table-toolbar"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CurrentPayrollTable } from "@/components/dashboard/hr/payroll-management/current-payroll-table"
import type { PayrollRecord } from "@/components/dashboard/hr/payroll-management/mock-data"

interface CurrentPayrollTabProps {
  department: string
  onDepartmentChange: (value: string) => void
  payrollStatus: string
  onPayrollStatusChange: (value: string) => void
  records: PayrollRecord[]
  totalCount: number
}

export function CurrentPayrollTab({
  department,
  onDepartmentChange,
  payrollStatus,
  onPayrollStatusChange,
  records,
  totalCount,
}: CurrentPayrollTabProps) {
  return (
    <>
      <TableToolbar searchPlaceholder="Search employees...">
        <Select value={department} onValueChange={onDepartmentChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            <SelectItem value="engineering">Engineering</SelectItem>
            <SelectItem value="marketing">Marketing</SelectItem>
            <SelectItem value="finance">Finance</SelectItem>
            <SelectItem value="human resources">Human Resources</SelectItem>
          </SelectContent>
        </Select>
        <Select value={payrollStatus} onValueChange={onPayrollStatusChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="processed">Processed</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
          </SelectContent>
        </Select>
      </TableToolbar>

      <CurrentPayrollTable records={records} />

      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Showing <strong>{records.length}</strong> of <strong>{totalCount}</strong> employees
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm" disabled>
            Next
          </Button>
        </div>
      </div>
    </>
  )
}

import { EmployeeAvatarCell } from "@/components/dashboard/hr/shared/employee-avatar-cell"
import { RowActionsMenu } from "@/components/shared/row-actions-menu"
import { Badge } from "@/components/ui/badge"
import { DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Eye, FileText, Mail, Printer } from "lucide-react"
import type { PayrollRecord } from "@/components/dashboard/hr/payroll-management/mock-data"

export function CurrentPayrollTable({ records }: { records: PayrollRecord[] }) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Employee</TableHead>
            <TableHead>ID</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Position</TableHead>
            <TableHead>Salary</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {records.map((record) => (
            <TableRow key={record.id}>
              <TableCell>
                <EmployeeAvatarCell employee={record.employee} />
              </TableCell>
              <TableCell>{record.employeeId}</TableCell>
              <TableCell>{record.department}</TableCell>
              <TableCell>{record.position}</TableCell>
              <TableCell>{record.salary}</TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className={
                    record.status === "Processed"
                      ? "border-green-500 text-green-500"
                      : "border-amber-500 text-amber-500"
                  }
                >
                  {record.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <RowActionsMenu>
                  <DropdownMenuItem>
                    <Eye className="mr-2 h-4 w-4" />
                    View Details
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <FileText className="mr-2 h-4 w-4" />
                    Generate Payslip
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Mail className="mr-2 h-4 w-4" />
                    Email Payslip
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Printer className="mr-2 h-4 w-4" />
                    Print Payslip
                  </DropdownMenuItem>
                </RowActionsMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

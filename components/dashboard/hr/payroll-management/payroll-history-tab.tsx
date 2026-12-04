import { RowActionsMenu } from "@/components/shared/row-actions-menu"
import { TableToolbar } from "@/components/shared/table-toolbar"
import { Badge } from "@/components/ui/badge"
import { DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Download, Eye, FileText, Printer } from "lucide-react"
import { payrollHistory } from "@/components/dashboard/hr/payroll-management/mock-data"

export function PayrollHistoryTab() {
  return (
    <>
      <TableToolbar searchPlaceholder="Search payroll periods..." />

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Period</TableHead>
              <TableHead>Total Employees</TableHead>
              <TableHead>Total Amount</TableHead>
              <TableHead>Processed Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payrollHistory.map((record) => (
              <TableRow key={record.id}>
                <TableCell className="font-medium">{record.period}</TableCell>
                <TableCell>{record.totalEmployees}</TableCell>
                <TableCell>{record.totalAmount}</TableCell>
                <TableCell>{new Date(record.processedDate).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="border-green-500 text-green-500">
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
                      View Report
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Download className="mr-2 h-4 w-4" />
                      Download Report
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Printer className="mr-2 h-4 w-4" />
                      Print Report
                    </DropdownMenuItem>
                  </RowActionsMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  )
}

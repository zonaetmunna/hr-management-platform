import { EmployeeAvatarCell } from "@/components/dashboard/hr/shared/employee-avatar-cell"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle, Clock, XCircle } from "lucide-react"
import { attendanceData } from "@/components/dashboard/hr/attendance-management/mock-data"

const STATUS_STYLES: Record<string, { icon: typeof CheckCircle; className: string }> = {
  Present: { icon: CheckCircle, className: "text-green-500" },
  Absent: { icon: XCircle, className: "text-red-500" },
}

const DEFAULT_STATUS_STYLE = { icon: Clock, className: "text-amber-500" }

function AttendanceStatus({ status }: { status: string }) {
  const { icon: Icon, className } = STATUS_STYLES[status] ?? DEFAULT_STATUS_STYLE
  return (
    <div className="flex items-center gap-2">
      <Icon className={`h-4 w-4 ${className}`} />
      <span className={`text-sm ${className}`}>{status}</span>
    </div>
  )
}

export function AttendanceTable() {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Employee</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Check In</TableHead>
            <TableHead>Check Out</TableHead>
            <TableHead>Work Hours</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {attendanceData.map((record) => (
            <TableRow key={record.id}>
              <TableCell>
                <EmployeeAvatarCell employee={record.employee} />
              </TableCell>
              <TableCell>{record.department}</TableCell>
              <TableCell>{record.checkIn}</TableCell>
              <TableCell>{record.checkOut}</TableCell>
              <TableCell>{record.workHours}</TableCell>
              <TableCell>
                <AttendanceStatus status={record.status} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

"use client"

import { StatusBadge, type StatusTone } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  XCircle,
  type LucideIcon,
} from "lucide-react"

import type { AttendanceRecord } from "@/components/dashboard/employee/employee-attendance/types"

interface StatusStyle {
  icon: LucideIcon
  iconClassName: string
  tone: StatusTone
  badgeClassName: string
}

const STATUS_STYLES: Record<string, StatusStyle> = {
  Present: {
    icon: CheckCircle,
    iconClassName: "text-green-500",
    tone: "success",
    badgeClassName: "border-green-200",
  },
  Absent: { icon: XCircle, iconClassName: "text-red-500", tone: "danger", badgeClassName: "border-red-200" },
}

const OTHER_STATUS_STYLE: StatusStyle = {
  icon: Clock,
  iconClassName: "text-amber-500",
  tone: "neutral",
  badgeClassName: "text-amber-600 bg-amber-50 dark:bg-amber-900/20 border-amber-200",
}

interface AttendanceRecordsCardProps {
  month: string
  records: AttendanceRecord[]
  isLoading: boolean
  onPreviousMonth: () => void
  onNextMonth: () => void
}

export function AttendanceRecordsCard({
  month,
  records,
  isLoading,
  onPreviousMonth,
  onNextMonth,
}: AttendanceRecordsCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <CardTitle>Attendance Records</CardTitle>
            <CardDescription>View and filter your attendance history</CardDescription>
          </div>
          <div className="flex items-center gap-2 mt-4 md:mt-0">
            <div className="flex items-center">
              <Button variant="outline" size="icon" onClick={onPreviousMonth}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="w-36 text-center">
                <span className="text-sm font-medium">{month}</span>
              </div>
              <Button variant="outline" size="icon" onClick={onNextMonth}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Check In</TableHead>
                <TableHead>Check Out</TableHead>
                <TableHead>Work Hours</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8">
                    Loading attendance records...
                  </TableCell>
                </TableRow>
              ) : records.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8">
                    No attendance records found
                  </TableCell>
                </TableRow>
              ) : (
                records.map((record) => {
                  const {
                    icon: StatusIcon,
                    iconClassName,
                    tone,
                    badgeClassName,
                  } = STATUS_STYLES[record.status] ?? OTHER_STATUS_STYLE
                  return (
                    <TableRow key={record.id}>
                      <TableCell>{record.date}</TableCell>
                      <TableCell>{record.checkIn}</TableCell>
                      <TableCell>{record.checkOut}</TableCell>
                      <TableCell>{record.workHours}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <StatusIcon className={`h-4 w-4 ${iconClassName}`} />
                          <StatusBadge tone={tone} className={badgeClassName}>
                            {record.status}
                          </StatusBadge>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { format } from "date-fns"
import { Clock } from "lucide-react"

import type { ApiAttendance } from "@/components/dashboard/employee/employee-attendance/types"

interface TodayAttendanceCardProps {
  todayRecord: ApiAttendance | null
  onCheckIn: () => void
  onCheckOut: () => void
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

export function TodayAttendanceCard({ todayRecord, onCheckIn, onCheckOut }: TodayAttendanceCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Today&apos;s Attendance</CardTitle>
        <CardDescription>Record your check-in and check-out times</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="text-center sm:text-left">
            <p className="text-sm text-muted-foreground">Current Date</p>
            <p className="text-xl font-bold">{format(new Date(), "PPP")}</p>
          </div>
          <div className="text-center sm:text-left">
            <p className="text-sm text-muted-foreground">Current Time</p>
            <p className="text-xl font-bold">{format(new Date(), "p")}</p>
          </div>
          <div className="flex-1"></div>
          <div className="flex gap-2">
            <Button onClick={onCheckIn} disabled={!!todayRecord?.checkIn}>
              <Clock className="mr-2 h-4 w-4" />
              {todayRecord?.checkIn ? "Checked In" : "Check In"}
            </Button>
            <Button
              onClick={onCheckOut}
              variant="outline"
              disabled={!todayRecord?.checkIn || !!todayRecord?.checkOut}
            >
              <Clock className="mr-2 h-4 w-4" />
              {todayRecord?.checkOut ? "Checked Out" : "Check Out"}
            </Button>
          </div>
        </div>
        {todayRecord && (
          <div className="mt-4 text-sm text-muted-foreground">
            {todayRecord.checkIn && (
              <p>
                Check-in: {format(new Date(todayRecord.checkIn), "hh:mm a")} | Status:
                <span
                  className={
                    todayRecord.status === "present"
                      ? "text-green-500"
                      : todayRecord.status === "late"
                        ? "text-amber-500"
                        : "text-red-500"
                  }
                >
                  {" "}
                  {capitalize(todayRecord.status)}
                </span>
              </p>
            )}
            {todayRecord.checkOut && <p>Check-out: {format(new Date(todayRecord.checkOut), "hh:mm a")}</p>}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

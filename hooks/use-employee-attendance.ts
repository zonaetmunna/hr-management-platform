"use client"

import { format } from "date-fns"
import { useEffect, useState } from "react"
import { toast } from "react-hot-toast"

import { mockAttendanceData, mockSummary } from "@/components/dashboard/employee/employee-attendance/mock-data"
import type { AttendanceRecord, AttendanceSummary } from "@/components/dashboard/employee/employee-attendance/types"
import { useOrgApi } from "@/hooks/use-org-api"
import { MONTH_NAMES } from "@/lib/format"

const emptyMonthSummary = {
  present: 0,
  late: 0,
  absent: 0,
  workingDays: 0,
  attendancePercentage: 0,
  averageWorkHours: "0h 0m",
}

function calculateWorkHours(checkIn: string | null, checkOut: string | null): string {
  if (!checkIn || !checkOut) return "0h 00m"

  const diffMs = new Date(checkOut).getTime() - new Date(checkIn).getTime()
  const diffHrs = Math.floor(diffMs / (1000 * 60 * 60))
  const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))

  return `${diffHrs}h ${diffMins.toString().padStart(2, "0")}m`
}

export function useEmployeeAttendance() {
  const apiPath = useOrgApi()
  const [month, setMonth] = useState<string>(format(new Date(), "MMMM yyyy"))
  const [attendanceData, setAttendanceData] = useState<AttendanceRecord[]>([])
  const [summary, setSummary] = useState<AttendanceSummary>({
    currentMonth: { ...emptyMonthSummary },
    previousMonth: { ...emptyMonthSummary },
  })
  const [isLoading, setIsLoading] = useState(true)
  const [todayRecord, setTodayRecord] = useState<any>(null)

  useEffect(() => {
    fetchAttendance()
  }, [month])

  async function fetchAttendance() {
    try {
      setIsLoading(true)

      if (process.env.NODE_ENV === "development") {
        await new Promise(resolve => setTimeout(resolve, 500))
        setAttendanceData(mockAttendanceData)
        setSummary(mockSummary)
        setTodayRecord(null)
        setIsLoading(false)
        return
      }

      const [monthName, year] = month.split(" ")
      const monthNumber = MONTH_NAMES.indexOf(monthName) + 1

      const response = await fetch(apiPath(`/employee/attendance?month=${year}-${monthNumber.toString().padStart(2, "0")}`))

      if (!response.ok) {
        throw new Error("Failed to fetch attendance data")
      }

      const data = await response.json()

      const formattedAttendance = data.records.map((record: any) => ({
        id: record.id,
        date: format(new Date(record.date), "yyyy-MM-dd"),
        checkIn: record.checkIn ? format(new Date(record.checkIn), "hh:mm a") : "--:--",
        checkOut: record.checkOut ? format(new Date(record.checkOut), "hh:mm a") : "--:--",
        status: record.status.charAt(0).toUpperCase() + record.status.slice(1),
        workHours: calculateWorkHours(record.checkIn, record.checkOut),
      })) as AttendanceRecord[]

      setAttendanceData(formattedAttendance)
      setSummary(data.summary)
      setTodayRecord(data.todayRecord)
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An error occurred"
      toast.error(`Failed to load attendance data: ${errorMessage}`)
      setIsLoading(false)
    }
  }

  async function recordAttendance(method: "POST" | "PUT", fallbackError: string, successMessage: string) {
    try {
      const response = await fetch(apiPath("/employee/attendance"), { method })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || fallbackError)
      }

      const data = await response.json()
      setTodayRecord(data)
      toast.success(successMessage)
      await fetchAttendance()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : fallbackError)
    }
  }

  const handleCheckIn = () => recordAttendance("POST", "Failed to check in", "Check-in recorded successfully!")
  const handleCheckOut = () => recordAttendance("PUT", "Failed to check out", "Check-out recorded successfully!")

  function shiftMonth(offset: number) {
    const currentDate = new Date(month)
    currentDate.setMonth(currentDate.getMonth() + offset)
    setMonth(format(currentDate, "MMMM yyyy"))
  }

  return {
    month,
    attendanceData,
    summary,
    isLoading,
    todayRecord,
    handleCheckIn,
    handleCheckOut,
    goToPreviousMonth: () => shiftMonth(-1),
    goToNextMonth: () => shiftMonth(1),
  }
}

"use client"

import { teamAttendanceData } from "@/components/dashboard/team-lead/team-attendance/mock-data"
import { useState } from "react"

export function useTeamAttendance() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [attendanceStatus, setAttendanceStatus] = useState<string>("all")

  const filteredAttendance =
    attendanceStatus === "all"
      ? teamAttendanceData
      : teamAttendanceData.filter((record) => record.status.toLowerCase() === attendanceStatus.toLowerCase())

  return { date, setDate, attendanceStatus, setAttendanceStatus, filteredAttendance }
}

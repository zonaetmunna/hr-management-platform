import type { TrendStat } from "@/components/dashboard/team-lead/trend-stat-card"
import { AlertTriangle, CheckCircle, Clock, XCircle } from "lucide-react"

export const teamAttendanceData = [
  {
    id: 1,
    employee: {
      name: "John Doe",
      email: "john.doe@example.com",
      avatar: "/placeholder.svg",
      initials: "JD",
    },
    date: "2023-04-10",
    checkIn: "09:02 AM",
    checkOut: "05:45 PM",
    status: "Present",
    workHours: "8h 43m",
    position: "Senior Developer",
  },
  {
    id: 2,
    employee: {
      name: "Jane Smith",
      email: "jane.smith@example.com",
      avatar: "/placeholder.svg",
      initials: "JS",
    },
    date: "2023-04-10",
    checkIn: "08:55 AM",
    checkOut: "06:10 PM",
    status: "Present",
    workHours: "9h 15m",
    position: "UX Designer",
  },
  {
    id: 3,
    employee: {
      name: "Robert Johnson",
      email: "robert.johnson@example.com",
      avatar: "/placeholder.svg",
      initials: "RJ",
    },
    date: "2023-04-10",
    checkIn: "09:30 AM",
    checkOut: "05:30 PM",
    status: "Present",
    workHours: "8h 00m",
    position: "Backend Developer",
  },
  {
    id: 4,
    employee: {
      name: "Emily Davis",
      email: "emily.davis@example.com",
      avatar: "/placeholder.svg",
      initials: "ED",
    },
    date: "2023-04-10",
    checkIn: "10:15 AM",
    checkOut: "06:30 PM",
    status: "Late",
    workHours: "8h 15m",
    position: "UI Designer",
  },
  {
    id: 5,
    employee: {
      name: "Michael Wilson",
      email: "michael.wilson@example.com",
      avatar: "/placeholder.svg",
      initials: "MW",
    },
    date: "2023-04-10",
    checkIn: "--:--",
    checkOut: "--:--",
    status: "Absent",
    workHours: "0h 00m",
    position: "Frontend Developer",
  },
]

export type AttendanceRecord = (typeof teamAttendanceData)[number]

export const attendanceStats: TrendStat[] = [
  {
    title: "Present",
    icon: CheckCircle,
    iconClassName: "text-green-500",
    value: "3",
    direction: "up",
    change: "1",
    changeClassName: "text-green-500",
    label: "from yesterday",
  },
  {
    title: "Absent",
    icon: XCircle,
    iconClassName: "text-red-500",
    value: "1",
    direction: "up",
    change: "1",
    changeClassName: "text-red-500",
    label: "from yesterday",
  },
  {
    title: "Late",
    icon: Clock,
    iconClassName: "text-amber-500",
    value: "1",
    direction: "down",
    change: "1",
    changeClassName: "text-green-500",
    label: "from yesterday",
  },
  {
    title: "On Leave",
    icon: AlertTriangle,
    iconClassName: "text-blue-500",
    value: "0",
    direction: "down",
    change: "0",
    changeClassName: "text-gray-500",
    label: "from yesterday",
  },
]

const LATE_SEGMENT = "h-2 bg-amber-100 [&>div]:bg-amber-500"
const ABSENT_SEGMENT = "h-2 bg-red-100 [&>div]:bg-red-500"

export const weeklyAttendance = [
  { day: "Monday", summary: "100% Present", segments: [{ value: 100, className: "h-2" }] },
  { day: "Tuesday", summary: "100% Present", segments: [{ value: 100, className: "h-2" }] },
  {
    day: "Wednesday",
    summary: "80% Present, 20% Late",
    segments: [
      { value: 80, className: "h-2" },
      { value: 20, className: LATE_SEGMENT },
    ],
  },
  {
    day: "Thursday",
    summary: "60% Present, 20% Late, 20% Absent",
    segments: [
      { value: 60, className: "h-2" },
      { value: 20, className: LATE_SEGMENT },
      { value: 20, className: ABSENT_SEGMENT },
    ],
  },
  { day: "Friday", summary: "Today", segments: [{ value: 0, className: "h-2" }] },
]

export const memberAttendanceRates = [
  { name: "John Doe", rate: 98.5 },
  { name: "Jane Smith", rate: 100 },
  { name: "Robert Johnson", rate: 95.2 },
  { name: "Emily Davis", rate: 92.8 },
  { name: "Michael Wilson", rate: 88.5 },
]

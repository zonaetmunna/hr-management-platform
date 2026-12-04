import type { StatusTone } from "@/components/shared/status-badge"
import {
  AlertCircle,
  Bell,
  Calendar,
  CheckCircle,
  CreditCard,
  FileText,
  Mail,
  TrendingUp,
  XCircle,
  type LucideIcon,
} from "lucide-react"

export const STATS = [
  { title: "Leave Balance", icon: Calendar, value: "18 days", description: "Annual leave remaining" },
  { title: "Attendance", icon: FileText, value: "96.5%", description: "This month" },
  { title: "Next Payslip", icon: CreditCard, value: "Apr 30", description: "12 days remaining" },
  { title: "Announcements", icon: Mail, value: "3", description: "Unread messages" },
]

export const LEAVE_REQUESTS: {
  type: string
  dates: string
  days: string
  status: string
  tone: StatusTone
  icon: LucideIcon
  circleClassName: string
  iconClassName: string
}[] = [
  {
    type: "Annual Leave",
    dates: "Mar 15 - Mar 18, 2023",
    days: "4 days",
    status: "Approved",
    tone: "success",
    icon: CheckCircle,
    circleClassName: "bg-green-100 dark:bg-green-900/20",
    iconClassName: "text-green-600",
  },
  {
    type: "Sick Leave",
    dates: "Apr 22 - Apr 23, 2023",
    days: "2 days",
    status: "Pending",
    tone: "warning",
    icon: AlertCircle,
    circleClassName: "bg-yellow-100 dark:bg-yellow-900/20",
    iconClassName: "text-yellow-600",
  },
  {
    type: "Personal Leave",
    dates: "Feb 10, 2023",
    days: "1 day",
    status: "Rejected",
    tone: "danger",
    icon: XCircle,
    circleClassName: "bg-red-100 dark:bg-red-900/20",
    iconClassName: "text-red-600",
  },
]

export const UPCOMING_EVENTS = [
  {
    title: "Quarterly Town Hall",
    when: "Apr 28, 2023 • 3:00 PM",
    icon: Calendar,
    circleClassName: "bg-blue-100 dark:bg-blue-900/20",
    iconClassName: "text-blue-600",
  },
  {
    title: "Performance Review",
    when: "May 15, 2023 • 10:00 AM",
    icon: TrendingUp,
    circleClassName: "bg-purple-100 dark:bg-purple-900/20",
    iconClassName: "text-purple-600",
  },
  {
    title: "Team Building Event",
    when: "May 20, 2023 • All Day",
    icon: Bell,
    circleClassName: "bg-green-100 dark:bg-green-900/20",
    iconClassName: "text-green-600",
  },
]

export const GOALS = [
  { title: "Complete Project X", due: "May 30", progress: 75 },
  { title: "Learn New Framework", due: "Jun 15", progress: 40 },
  { title: "Improve Documentation", due: "Apr 28", progress: 90 },
]

export const RECENT_PAYSLIPS = [
  { title: "March 2023", subtitle: "Paid on Mar 31" },
  { title: "February 2023", subtitle: "Paid on Feb 28" },
  { title: "January 2023", subtitle: "Paid on Jan 31" },
]

export const DOCUMENTS = [
  { title: "Employment Contract", subtitle: "PDF • 2.4 MB" },
  { title: "ID Card", subtitle: "JPG • 1.2 MB" },
  { title: "Insurance Policy", subtitle: "PDF • 3.8 MB" },
]

import type { TrendStat } from "@/components/dashboard/team-lead/trend-stat-card"
import { Briefcase, Calendar, Clock, FileText, TrendingUp, Users } from "lucide-react"

export const dashboardStats: TrendStat[] = [
  {
    title: "Team Members",
    icon: Users,
    value: "12",
    direction: "up",
    change: "2",
    changeClassName: "text-green-500",
    label: "new this month",
  },
  {
    title: "Pending Leaves",
    icon: Calendar,
    value: "4",
    direction: "up",
    change: "2",
    changeClassName: "text-red-500",
    label: "from yesterday",
  },
  {
    title: "Team Attendance",
    icon: FileText,
    value: "92.5%",
    direction: "up",
    change: "1.5%",
    changeClassName: "text-green-500",
    label: "from last week",
  },
  {
    title: "Project Progress",
    icon: TrendingUp,
    value: "78%",
    direction: "down",
    change: "3%",
    changeClassName: "text-amber-500",
    label: "behind schedule",
  },
]

export const teamMembers = [
  { name: "John Doe", status: "Present", project: "Website Redesign", performance: 85 },
  { name: "Jane Smith", status: "On Leave", project: "Mobile App", performance: 92 },
  { name: "Robert Johnson", status: "Present", project: "API Integration", performance: 65 },
  { name: "Emily Davis", status: "Absent", project: "UI Design", performance: 78 },
] as const

export const pendingLeaveRequests = [
  { name: "Jane Smith", dates: "Apr 15 - Apr 20", type: "Annual Leave" },
  { name: "Robert Johnson", dates: "Apr 18", type: "Personal Leave" },
  { name: "Michael Wilson", dates: "Apr 22 - Apr 23", type: "Sick Leave" },
]

export const projects = [
  { name: "Website Redesign", due: "Apr 30", progress: 85 },
  { name: "Mobile App Development", due: "May 15", progress: 62 },
  { name: "API Integration", due: "Apr 25", progress: 45 },
]

export const performanceMetrics = [
  {
    label: "Task Completion",
    value: "87%",
    icon: TrendingUp,
    circleClassName: "bg-green-100 dark:bg-green-900/20",
    iconClassName: "text-green-600",
  },
  {
    label: "On-time Delivery",
    value: "92%",
    icon: Clock,
    circleClassName: "bg-blue-100 dark:bg-blue-900/20",
    iconClassName: "text-blue-600",
  },
  {
    label: "Quality Rating",
    value: "4.2/5",
    icon: Briefcase,
    circleClassName: "bg-purple-100 dark:bg-purple-900/20",
    iconClassName: "text-purple-600",
  },
]

export const recentFeedback = [
  {
    name: "John Doe",
    time: "2 days ago",
    message: "Need more clarity on the API integration requirements. Can we schedule a meeting?",
  },
  {
    name: "Jane Smith",
    time: "3 days ago",
    message: "The new design system is working great. It's improved our development speed significantly.",
  },
  {
    name: "Robert Johnson",
    time: "5 days ago",
    message: "Concerned about the timeline for the mobile app. We might need additional resources.",
  },
]

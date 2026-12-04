import type { Section } from "@/lib/roles"
import {
  BarChart3,
  Briefcase,
  Building2,
  Calendar,
  CreditCard,
  FileText,
  GraduationCap,
  Laptop,
  LayoutDashboard,
  LifeBuoy,
  Mail,
  MessageSquare,
  Receipt,
  Settings,
  ShieldCheck,
  TrendingUp,
  User,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react"

// Hrefs are written without the org; the sidebar prefixes /<slug>.
export interface SidebarNavItem {
  title: string
  href: string
  icon: LucideIcon
}

export const SIDEBAR_NAV: Record<Section, SidebarNavItem[]> = {
  admin: [
    { title: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { title: "User Management", href: "/admin/users", icon: Users },
    { title: "Invites", href: "/admin/invites", icon: Mail },
    { title: "Roles & Permissions", href: "/admin/roles", icon: ShieldCheck },
    { title: "Departments", href: "/admin/departments", icon: Building2 },
    { title: "Leave Policies", href: "/admin/leave-policies", icon: Calendar },
    { title: "Salary Structures", href: "/admin/salary-structures", icon: CreditCard },
    { title: "Reports", href: "/admin/reports", icon: BarChart3 },
    { title: "System Settings", href: "/admin/settings", icon: Settings },
  ],
  hr: [
    { title: "Dashboard", href: "/hr/dashboard", icon: LayoutDashboard },
    { title: "Employee Onboarding", href: "/hr/onboarding", icon: UserPlus },
    { title: "Employee Profiles", href: "/hr/employees", icon: Users },
    { title: "Attendance", href: "/hr/attendance", icon: Calendar },
    { title: "Leave Management", href: "/hr/leaves", icon: FileText },
    { title: "Documents", href: "/hr/documents", icon: FileText },
    { title: "Payroll", href: "/hr/payroll", icon: CreditCard },
    { title: "Appraisals", href: "/hr/appraisals", icon: TrendingUp },
    { title: "Announcements", href: "/hr/announcements", icon: Mail },
    { title: "Reports", href: "/hr/reports", icon: BarChart3 },
  ],
  "team-lead": [
    { title: "Dashboard", href: "/team-lead/dashboard", icon: LayoutDashboard },
    { title: "Team Members", href: "/team-lead/team", icon: Users },
    { title: "Attendance", href: "/team-lead/attendance", icon: Calendar },
    { title: "Leave Approvals", href: "/team-lead/leaves", icon: FileText },
    { title: "Performance", href: "/team-lead/performance", icon: TrendingUp },
    { title: "Projects", href: "/team-lead/projects", icon: Briefcase },
    { title: "Feedback", href: "/team-lead/feedback", icon: MessageSquare },
  ],
  employee: [
    { title: "Dashboard", href: "/employee/dashboard", icon: LayoutDashboard },
    { title: "My Profile", href: "/employee/profile", icon: User },
    { title: "Leave", href: "/employee/leaves", icon: Calendar },
    { title: "Attendance", href: "/employee/attendance", icon: FileText },
    { title: "Payslips", href: "/employee/payslips", icon: CreditCard },
    { title: "Documents", href: "/employee/documents", icon: FileText },
    { title: "Announcements", href: "/employee/announcements", icon: Mail },
    { title: "Goals", href: "/employee/goals", icon: TrendingUp },
    { title: "Support", href: "/employee/support", icon: LifeBuoy },
  ],
}

export function getExtraModules(section: Section): SidebarNavItem[] {
  return [
    { title: "Recruitment", href: `/${section}/recruitment`, icon: Briefcase },
    { title: "Training", href: `/${section}/training`, icon: GraduationCap },
    { title: "Performance", href: `/${section}/performance`, icon: TrendingUp },
    { title: "Expenses", href: `/${section}/expenses`, icon: Receipt },
    { title: "Assets", href: `/${section}/assets`, icon: Laptop },
  ]
}

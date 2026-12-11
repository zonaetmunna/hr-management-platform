import { AlertCircle, Briefcase, Building, CheckCircle, Clock, FileText, User } from "lucide-react"

export const onboardingEmployees = [
  {
    id: 1,
    name: "Michael Wilson",
    position: "Senior Developer",
    department: "Engineering",
    startDate: "2023-04-15",
    avatar: "/placeholder.svg",
    status: "In Progress",
    progress: 65,
    stage: "Documentation",
  },
  {
    id: 2,
    name: "Emily Davis",
    position: "Marketing Specialist",
    department: "Marketing",
    startDate: "2023-04-18",
    avatar: "/placeholder.svg",
    status: "In Progress",
    progress: 40,
    stage: "IT Setup",
  },
  {
    id: 3,
    name: "Alex Thompson",
    position: "Product Manager",
    department: "Product",
    startDate: "2023-04-22",
    avatar: "/placeholder.svg",
    status: "Not Started",
    progress: 0,
    stage: "Pending",
  },
  {
    id: 4,
    name: "Sarah Lee",
    position: "HR Specialist",
    department: "Human Resources",
    startDate: "2023-04-25",
    avatar: "/placeholder.svg",
    status: "Not Started",
    progress: 0,
    stage: "Pending",
  },
  {
    id: 5,
    name: "James Rodriguez",
    position: "Financial Analyst",
    department: "Finance",
    startDate: "2023-04-10",
    avatar: "/placeholder.svg",
    status: "Completed",
    progress: 100,
    stage: "Completed",
  },
]

export type OnboardingEmployee = (typeof onboardingEmployees)[number]

export const checklistItems = [
  { id: 1, title: "Personal Information", completed: true },
  { id: 2, title: "Employment Details", completed: true },
  { id: 3, title: "Documentation", completed: false },
  { id: 4, title: "IT Setup", completed: false },
  { id: 5, title: "Training", completed: false },
  { id: 6, title: "Department Introduction", completed: false },
  { id: 7, title: "First Week Schedule", completed: false },
]

export const onboardingActivities = [
  {
    title: "Documentation Submitted",
    time: "2 hours ago",
    icon: FileText,
    circleClassName: "bg-blue-100 dark:bg-blue-900/20",
    iconClassName: "text-blue-600",
  },
  {
    title: "Personal Information Completed",
    time: "1 day ago",
    icon: CheckCircle,
    circleClassName: "bg-green-100 dark:bg-green-900/20",
    iconClassName: "text-green-600",
  },
  {
    title: "Onboarding Process Started",
    time: "2 days ago",
    icon: Clock,
    circleClassName: "bg-amber-100 dark:bg-amber-900/20",
    iconClassName: "text-amber-600",
  },
]

const SUBMITTED = {
  icon: CheckCircle,
  circleClassName: "bg-green-100 dark:bg-green-900/20",
  iconClassName: "text-green-600",
  action: "View",
}
const PENDING = {
  icon: AlertCircle,
  circleClassName: "bg-amber-100 dark:bg-amber-900/20",
  iconClassName: "text-amber-600",
  action: "Upload",
}

export const requiredDocuments = [
  { title: "ID Proof", subtitle: "Submitted on Apr 12, 2023", ...SUBMITTED },
  { title: "Address Proof", subtitle: "Submitted on Apr 12, 2023", ...SUBMITTED },
  { title: "Educational Certificates", subtitle: "Pending", ...PENDING },
  { title: "Previous Employment Certificate", subtitle: "Pending", ...PENDING },
  { title: "Bank Details", subtitle: "Pending", ...PENDING },
]

export const onboardingNotes = [
  {
    author: "Jane Smith",
    date: "Apr 13, 2023",
    text: "Michael has completed his initial paperwork. Still waiting on his educational certificates and previous employment verification.",
  },
  {
    author: "Robert Johnson",
    date: "Apr 11, 2023",
    text: "IT setup is scheduled for April 14th. Laptop and access cards are ready for distribution.",
  },
]

export const onboardingTemplates = [
  {
    title: "General Employee",
    description: "Standard onboarding process",
    summary: "7 steps • 14 days",
    icon: User,
  },
  {
    title: "Technical Roles",
    description: "For developers and engineers",
    summary: "9 steps • 21 days",
    icon: Briefcase,
  },
  {
    title: "Management",
    description: "For team leads and managers",
    summary: "12 steps • 30 days",
    icon: Building,
  },
]

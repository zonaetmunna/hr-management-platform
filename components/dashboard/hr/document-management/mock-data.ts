import { Calendar, Edit, Eye, File, FileText, Trash2, Upload, Users } from "lucide-react"

export const documents = [
  {
    id: 1,
    name: "Employee Handbook 2023.pdf",
    type: "PDF",
    size: "2.4 MB",
    category: "Policies",
    uploadedBy: { name: "Jane Smith", email: "jane.smith@example.com", avatar: "/placeholder.svg" },
    uploadDate: "2023-03-15",
    access: "All Employees",
  },
  {
    id: 2,
    name: "Leave Policy.docx",
    type: "DOCX",
    size: "1.2 MB",
    category: "Policies",
    uploadedBy: { name: "Robert Johnson", email: "robert.johnson@example.com", avatar: "/placeholder.svg" },
    uploadDate: "2023-03-10",
    access: "All Employees",
  },
  {
    id: 3,
    name: "Salary Structure 2023.xlsx",
    type: "XLSX",
    size: "3.5 MB",
    category: "Finance",
    uploadedBy: { name: "Emily Davis", email: "emily.davis@example.com", avatar: "/placeholder.svg" },
    uploadDate: "2023-04-05",
    access: "HR & Management",
  },
  {
    id: 4,
    name: "Onboarding Checklist.pdf",
    type: "PDF",
    size: "1.8 MB",
    category: "HR",
    uploadedBy: { name: "Jane Smith", email: "jane.smith@example.com", avatar: "/placeholder.svg" },
    uploadDate: "2023-02-28",
    access: "HR Only",
  },
  {
    id: 5,
    name: "Company Calendar 2023.ics",
    type: "ICS",
    size: "0.5 MB",
    category: "General",
    uploadedBy: { name: "Michael Wilson", email: "michael.wilson@example.com", avatar: "/placeholder.svg" },
    uploadDate: "2023-01-15",
    access: "All Employees",
  },
]

export type CompanyDocument = (typeof documents)[number]

export const employeeDocuments = [
  {
    id: 1,
    employee: { name: "John Doe", email: "john.doe@example.com", avatar: "/placeholder.svg" },
    documents: [
      {
        id: 101,
        name: "ID Proof.pdf",
        type: "PDF",
        size: "1.2 MB",
        uploadDate: "2023-03-15",
        status: "Verified",
      },
      {
        id: 102,
        name: "Address Proof.pdf",
        type: "PDF",
        size: "0.8 MB",
        uploadDate: "2023-03-15",
        status: "Verified",
      },
      {
        id: 103,
        name: "Education Certificate.pdf",
        type: "PDF",
        size: "2.1 MB",
        uploadDate: "2023-03-15",
        status: "Pending",
      },
    ],
  },
  {
    id: 2,
    employee: { name: "Jane Smith", email: "jane.smith@example.com", avatar: "/placeholder.svg" },
    documents: [
      {
        id: 201,
        name: "ID Proof.pdf",
        type: "PDF",
        size: "1.5 MB",
        uploadDate: "2023-02-20",
        status: "Verified",
      },
      {
        id: 202,
        name: "Address Proof.pdf",
        type: "PDF",
        size: "0.9 MB",
        uploadDate: "2023-02-20",
        status: "Verified",
      },
      {
        id: 203,
        name: "Education Certificate.pdf",
        type: "PDF",
        size: "1.8 MB",
        uploadDate: "2023-02-20",
        status: "Verified",
      },
    ],
  },
]

export type EmployeeDocumentGroup = (typeof employeeDocuments)[number]

export const documentCategories = [
  {
    name: "Policies",
    count: 12,
    icon: FileText,
    circleClassName: "bg-blue-100 dark:bg-blue-900/20",
    iconClassName: "text-blue-600",
  },
  {
    name: "HR",
    count: 18,
    icon: Users,
    circleClassName: "bg-green-100 dark:bg-green-900/20",
    iconClassName: "text-green-600",
  },
  {
    name: "Finance",
    count: 8,
    icon: Calendar,
    circleClassName: "bg-purple-100 dark:bg-purple-900/20",
    iconClassName: "text-purple-600",
  },
  {
    name: "General",
    count: 15,
    icon: File,
    circleClassName: "bg-amber-100 dark:bg-amber-900/20",
    iconClassName: "text-amber-600",
  },
]

export const documentActivities = [
  {
    title: "New document uploaded",
    description: 'Jane Smith uploaded "Salary Structure 2023.xlsx"',
    time: "2 hours ago",
    icon: Upload,
    circleClassName: "bg-blue-100 dark:bg-blue-900/20",
    iconClassName: "text-blue-600",
  },
  {
    title: "Document viewed",
    description: 'Robert Johnson viewed "Employee Handbook 2023.pdf"',
    time: "5 hours ago",
    icon: Eye,
    circleClassName: "bg-green-100 dark:bg-green-900/20",
    iconClassName: "text-green-600",
  },
  {
    title: "Document updated",
    description: 'Emily Davis updated "Leave Policy.docx"',
    time: "1 day ago",
    icon: Edit,
    circleClassName: "bg-amber-100 dark:bg-amber-900/20",
    iconClassName: "text-amber-600",
  },
  {
    title: "Document deleted",
    description: 'Michael Wilson deleted "Old Policy.pdf"',
    time: "2 days ago",
    icon: Trash2,
    circleClassName: "bg-red-100 dark:bg-red-900/20",
    iconClassName: "text-red-600",
  },
]

export const storageBreakdown = [
  { label: "PDF Documents", size: "120.5 MB", dotClassName: "bg-blue-500" },
  { label: "Word Documents", size: "45.2 MB", dotClassName: "bg-green-500" },
  { label: "Excel Spreadsheets", size: "65.8 MB", dotClassName: "bg-amber-500" },
  { label: "Other Files", size: "14.3 MB", dotClassName: "bg-purple-500" },
]

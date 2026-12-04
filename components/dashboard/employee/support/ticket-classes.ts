const GREEN = "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
const BLUE = "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
const YELLOW = "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
const RED = "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
const GRAY = "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400"

const STATUS_CLASSES: Record<string, string> = {
  Resolved: GREEN,
  "In Progress": BLUE,
  Pending: YELLOW,
}

const PRIORITY_CLASSES: Record<string, string> = {
  High: RED,
  Urgent: RED,
  Medium: YELLOW,
}

export function getTicketStatusClasses(status: string) {
  return STATUS_CLASSES[status] ?? GRAY
}

export function getTicketPriorityClasses(priority: string) {
  return PRIORITY_CLASSES[priority] ?? GRAY
}

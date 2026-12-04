const MEMBER_STATUS_CLASSES: Record<string, string> = {
  Excellent: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
  Good: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
  "Needs Improvement": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
}

const DEFAULT_CLASSES = "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400"

export function getMemberStatusClasses(status: string) {
  return MEMBER_STATUS_CLASSES[status] ?? DEFAULT_CLASSES
}

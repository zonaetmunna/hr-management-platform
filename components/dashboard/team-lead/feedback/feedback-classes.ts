const GREEN = "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
const BLUE = "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
const YELLOW = "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"

export function getFeedbackTypeClasses(type: string) {
  return type === "Positive" ? GREEN : BLUE
}

export function getFeedbackStatusClasses(status: string) {
  return status === "Draft" ? YELLOW : GREEN
}

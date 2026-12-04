export function StatusPill({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
        status === "Active"
          ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300"
          : "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300"
      }`}
    >
      {status}
    </span>
  )
}

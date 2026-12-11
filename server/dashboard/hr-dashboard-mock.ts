const DAY_MS = 24 * 60 * 60 * 1000

// Placeholders until there are calendar, activity log and payroll totals to read from.
export const ATTENDANCE_RATE = 96.5
export const ONBOARDING_IN_PROGRESS = 2
export const PAYROLL_TOTAL = 875450

export function mockUpcomingEvents() {
  return [
    {
      id: 1,
      type: "birthday",
      title: "John Smith's Birthday",
      date: new Date(Date.now() + 2 * DAY_MS).toISOString(),
    },
    {
      id: 2,
      type: "event",
      title: "Company Town Hall",
      date: new Date(Date.now() + 4 * DAY_MS).toISOString(),
    },
    {
      id: 3,
      type: "review",
      title: "Quarterly Performance Reviews",
      date: new Date(Date.now() + 7 * DAY_MS).toISOString(),
    },
    {
      id: 4,
      type: "event",
      title: "New Employee Orientation",
      date: new Date(Date.now() + 9 * DAY_MS).toISOString(),
    },
  ]
}

export function mockRecentActivities() {
  return [
    {
      id: 1,
      userName: "Sarah Johnson",
      userAvatar: "/placeholder.svg",
      userInitials: "SJ",
      action: "Approved leave request for Michael Brown",
      timestamp: new Date(Date.now() - 1 * DAY_MS).toISOString(),
    },
    {
      id: 2,
      userName: "David Wilson",
      userAvatar: "/placeholder.svg",
      userInitials: "DW",
      action: "Added new employee: Emma Thompson",
      timestamp: new Date(Date.now() - 2 * DAY_MS).toISOString(),
    },
    {
      id: 3,
      userName: "Sarah Johnson",
      userAvatar: "/placeholder.svg",
      userInitials: "SJ",
      action: "Generated payroll for current month",
      timestamp: new Date(Date.now() - 3 * DAY_MS).toISOString(),
    },
    {
      id: 4,
      userName: "Lisa Miller",
      userAvatar: "/placeholder.svg",
      userInitials: "LM",
      action: "Updated department structure",
      timestamp: new Date(Date.now() - 4 * DAY_MS).toISOString(),
    },
  ]
}

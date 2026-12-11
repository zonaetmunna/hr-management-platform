export type Leave = {
  id: string
  type: string
  startDate: Date
  endDate: Date
  status: string
  reason: string
  createdAt: Date
}

// A leave as the API returns it, before dates are parsed.
export type ApiLeave = Omit<Leave, "startDate" | "endDate" | "createdAt"> & {
  startDate: string
  endDate: string
  createdAt: string
}

export type LeaveBalance = { total: number; used: number; remaining: number }

export type LeaveBalances = {
  annual: LeaveBalance
  sick: LeaveBalance
  personal: LeaveBalance
}

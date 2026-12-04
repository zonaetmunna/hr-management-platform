export type Leave = {
  id: string
  type: string
  startDate: Date
  endDate: Date
  status: string
  reason: string
  createdAt: Date
}

export type LeaveBalance = { total: number; used: number; remaining: number }

export type LeaveBalances = {
  annual: LeaveBalance
  sick: LeaveBalance
  personal: LeaveBalance
}

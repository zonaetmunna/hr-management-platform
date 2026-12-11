export type Payslip = {
  id: string
  period: string
  issueDate: Date
  status: "Paid" | "Processing" | "Pending"
  grossAmount: number
  netAmount: number
  paymentMethod: string
  deductions: number
}

export type ApiPayslip = Omit<Payslip, "issueDate"> & { issueDate: string }

export type YearSummary = {
  totalEarnings: number
  totalDeductions: number
  totalNetPay: number
  taxPaid: number
  insurancePaid: number
  pensionPaid: number
}

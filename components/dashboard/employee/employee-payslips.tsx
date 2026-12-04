"use client"

import { AlertCircle } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useEmployeePayslips } from "@/hooks/use-employee-payslips"

import { PayslipHistoryCard } from "@/components/dashboard/employee/employee-payslips/payslip-history-card"
import { YearSummaryCards } from "@/components/dashboard/employee/employee-payslips/year-summary-cards"

export function EmployeePayslips() {
  const { payslips, isLoading, year, setYear, yearSummary, availableYears, error, retry, handleDownload } =
    useEmployeePayslips()

  if (error) {
    return (
      <div className="flex items-center justify-center p-6">
        <div className="text-center">
          <AlertCircle className="mx-auto h-10 w-10 text-red-500" />
          <h3 className="mt-2 text-lg font-medium">Error loading payslips</h3>
          <p className="mt-1 text-sm text-muted-foreground">{error}</p>
          <Button className="mt-4" onClick={retry}>
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">My Payslips</h2>
        <p className="text-muted-foreground">View and download your payslips</p>
      </div>

      <div className="flex items-center gap-2">
        <p className="text-sm font-medium">Select Year:</p>
        <Select value={year} onValueChange={setYear}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select year" />
          </SelectTrigger>
          <SelectContent>
            {availableYears.map(y => (
              <SelectItem key={y} value={y}>{y}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <YearSummaryCards year={year} summary={yearSummary} />

      <PayslipHistoryCard year={year} payslips={payslips} isLoading={isLoading} onDownload={handleDownload} />

      {process.env.NODE_ENV === "development" && (
        <div className="mt-8 p-4 border border-dashed rounded-md">
          <h3 className="text-sm font-semibold mb-2">Development Testing</h3>
          <div className="space-y-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast.success("Test notification")}
            >
              Test Toast
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

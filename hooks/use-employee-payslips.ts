"use client"

import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"

import type {
  ApiPayslip,
  Payslip,
  YearSummary,
} from "@/components/dashboard/employee/employee-payslips/types"
import { useOrgApi } from "@/hooks/use-org-api"

export function useEmployeePayslips() {
  const apiPath = useOrgApi()
  const [payslips, setPayslips] = useState<Payslip[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [year, setYear] = useState<string>(new Date().getFullYear().toString())
  const [yearSummary, setYearSummary] = useState<YearSummary>({
    totalEarnings: 0,
    totalDeductions: 0,
    totalNetPay: 0,
    taxPaid: 0,
    insurancePaid: 0,
    pensionPaid: 0,
  })
  const [availableYears, setAvailableYears] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)

  const fetchPayslips = useCallback(
    async (year: string) => {
      try {
        setIsLoading(true)

        const response = await fetch(apiPath(`/employee/payslips?year=${year}`))

        if (!response.ok) {
          throw new Error("Failed to load payslips")
        }

        const data = await response.json()

        const formattedPayslips = data.payslips.map((payslip: ApiPayslip) => ({
          ...payslip,
          issueDate: new Date(payslip.issueDate),
        }))

        setPayslips(formattedPayslips)
        setYearSummary(data.yearSummary)
        setAvailableYears(data.availableYears.map((y: number) => y.toString()))

        setIsLoading(false)
      } catch (error) {
        setError(error instanceof Error ? error.message : "An error occurred")
        toast.error("Failed to load payslips")
        setIsLoading(false)
      }
    },
    [apiPath],
  )

  useEffect(() => {
    fetchPayslips(year)
  }, [fetchPayslips, year])

  // Download is not wired to a PDF endpoint yet; it only confirms the click.
  function handleDownload(payslipId: string) {
    toast.success(`Downloading payslip ${payslipId}...`)
  }

  return {
    payslips,
    isLoading,
    year,
    setYear,
    yearSummary,
    availableYears,
    error,
    retry: () => fetchPayslips(year),
    handleDownload,
  }
}

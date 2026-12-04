"use client"

import { mockDashboardData } from "@/components/dashboard/hr/hr-dashboard/mock-data"
import type { HrDashboardData } from "@/components/dashboard/hr/hr-dashboard/types"
import { useEffect, useState } from "react"
import { useOrgApi } from "@/hooks/use-org-api"

export function useHrDashboard() {
  const apiPath = useOrgApi()
  const [dashboardData, setDashboardData] = useState<HrDashboardData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        setIsLoading(true)
        const response = await fetch(apiPath("/hr/dashboard"))

        if (!response.ok) {
          throw new Error("Failed to fetch dashboard data")
        }

        const data = await response.json()
        setDashboardData(data)
      } catch (error) {
        console.error("Error fetching dashboard data:", error)
        setError(error instanceof Error ? error.message : "An error occurred")
      } finally {
        setIsLoading(false)
      }
    }

    // Show the mock data right away, then replace it with the API response.
    setDashboardData(mockDashboardData)
    setIsLoading(false)

    fetchDashboardData()
  }, [])

  return { dashboardData, isLoading, error }
}

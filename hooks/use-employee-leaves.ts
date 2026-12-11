"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useCallback, useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import {
  leaveFormSchema,
  type LeaveFormValues,
} from "@/components/dashboard/employee/employee-leaves/leave-form-schema"
import type { ApiLeave, Leave, LeaveBalances } from "@/components/dashboard/employee/employee-leaves/types"
import { useOrgApi } from "@/hooks/use-org-api"

export function useEmployeeLeaves() {
  const apiPath = useOrgApi()
  const [leaves, setLeaves] = useState<Leave[]>([])
  const [leaveBalances, setLeaveBalances] = useState<LeaveBalances>({
    annual: { total: 30, used: 0, remaining: 30 },
    sick: { total: 15, used: 0, remaining: 15 },
    personal: { total: 5, used: 0, remaining: 5 },
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)

  const form = useForm<LeaveFormValues>({
    resolver: zodResolver(leaveFormSchema),
    defaultValues: {
      type: "",
      reason: "",
    },
  })

  const fetchLeaves = useCallback(async () => {
    try {
      setIsLoading(true)
      const response = await fetch(apiPath("/employee/leaves"))

      if (!response.ok) {
        throw new Error("Failed to fetch leaves")
      }

      const data = await response.json()

      const formattedLeaves = data.leaves.map((leave: ApiLeave) => ({
        ...leave,
        startDate: new Date(leave.startDate),
        endDate: new Date(leave.endDate),
        createdAt: new Date(leave.createdAt),
      }))

      setLeaves(formattedLeaves)
      setLeaveBalances(data.balances)
    } catch (error) {
      setError(error instanceof Error ? error.message : "An error occurred")
      toast.error("Failed to load leave requests")
    } finally {
      setIsLoading(false)
    }
  }, [apiPath])

  useEffect(() => {
    fetchLeaves()
  }, [fetchLeaves])

  async function onSubmit(values: LeaveFormValues) {
    try {
      const response = await fetch(apiPath("/employee/leaves"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Failed to submit leave request")
      }

      await fetchLeaves()
      setIsFormOpen(false)
      form.reset()
      toast.success("Leave request submitted successfully")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "An error occurred")
    }
  }

  return { leaves, leaveBalances, isLoading, error, isFormOpen, setIsFormOpen, form, onSubmit }
}

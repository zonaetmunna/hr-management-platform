"use client"

import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useEmployeeLeaves } from "@/hooks/use-employee-leaves"

import { LeaveBalanceCards } from "@/components/dashboard/employee/employee-leaves/leave-balance-cards"
import { LeaveHistoryCard } from "@/components/dashboard/employee/employee-leaves/leave-history-card"
import { LeaveRequestDialog } from "@/components/dashboard/employee/employee-leaves/leave-request-dialog"

export function EmployeeLeaves() {
  const { leaves, leaveBalances, isLoading, error, isFormOpen, setIsFormOpen, form, onSubmit } =
    useEmployeeLeaves()

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (error) {
    return <div>Error: {error}</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Leave Requests</h2>
          <p className="text-muted-foreground">Manage your leave requests and balances</p>
        </div>
        <Button onClick={() => setIsFormOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> Request Leave
        </Button>
      </div>

      <LeaveBalanceCards balances={leaveBalances} />

      <LeaveHistoryCard leaves={leaves} />

      <LeaveRequestDialog open={isFormOpen} onOpenChange={setIsFormOpen} form={form} onSubmit={onSubmit} />
    </div>
  )
}

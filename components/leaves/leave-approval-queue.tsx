"use client"

import { LeaveDecisionRow } from "@/components/leaves/leave-decision-row"
import type { QueuedLeave } from "@/components/leaves/leave-types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useOrgApi } from "@/hooks/use-org-api"
import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"

// One queue for both approval steps; the API decides which requests belong to the caller.
export function LeaveApprovalQueue({ description }: { description: string }) {
  const apiPath = useOrgApi()
  const [leaves, setLeaves] = useState<QueuedLeave[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const loadQueue = useCallback(async () => {
    const response = await fetch(apiPath("/leaves"))
    if (response.ok) setLeaves(await response.json())
    setIsLoading(false)
  }, [apiPath])

  useEffect(() => {
    loadQueue()
  }, [loadQueue])

  async function decide(leaveId: string, decision: "approve" | "reject", note: string) {
    const response = await fetch(apiPath(`/leaves/${leaveId}/decision`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ decision, note: note || undefined }),
    })
    const data = await response.json()
    if (!response.ok) {
      toast.error(data.error ?? "Could not save the decision")
      return
    }
    toast.success(decision === "approve" ? "Approved" : "Rejected")
    await loadQueue()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Leave approvals</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p className="text-sm text-muted-foreground">Loading...</p>
        ) : leaves.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nothing waiting on you.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Decision</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaves.map((leave) => (
                <LeaveDecisionRow key={leave.id} leave={leave} onDecide={decide} />
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}

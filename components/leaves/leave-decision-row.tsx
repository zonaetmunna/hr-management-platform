"use client"

import { LeaveHistory } from "@/components/leaves/leave-history"
import { LEAVE_STATUS_LABELS, type QueuedLeave } from "@/components/leaves/leave-types"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TableCell, TableRow } from "@/components/ui/table"
import { format } from "date-fns"
import { useState } from "react"

interface LeaveDecisionRowProps {
  leave: QueuedLeave
  onDecide: (leaveId: string, decision: "approve" | "reject", note: string) => Promise<void>
}

export function LeaveDecisionRow({ leave, onDecide }: LeaveDecisionRowProps) {
  const [note, setNote] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const [showHistory, setShowHistory] = useState(false)

  async function decide(decision: "approve" | "reject") {
    setIsSaving(true)
    await onDecide(leave.id, decision, note)
    setIsSaving(false)
  }

  return (
    <>
      <TableRow>
        <TableCell>
          <p className="font-medium">{leave.user.name ?? leave.user.email}</p>
          <p className="text-xs text-muted-foreground">{leave.user.position}</p>
        </TableCell>
        <TableCell>{leave.type}</TableCell>
        <TableCell>
          {format(new Date(leave.startDate), "MMM d")} - {format(new Date(leave.endDate), "MMM d, yyyy")}
        </TableCell>
        <TableCell className="max-w-xs truncate">{leave.reason}</TableCell>
        <TableCell>
          <Badge variant="outline">{LEAVE_STATUS_LABELS[leave.status]}</Badge>
        </TableCell>
        <TableCell className="space-y-2">
          <Input placeholder="Note (optional)" value={note} onChange={(e) => setNote(e.target.value)} />
          <div className="flex gap-2">
            <Button size="sm" disabled={isSaving} onClick={() => decide("approve")}>
              Approve
            </Button>
            <Button size="sm" variant="outline" disabled={isSaving} onClick={() => decide("reject")}>
              Reject
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setShowHistory(!showHistory)}>
              History
            </Button>
          </div>
        </TableCell>
      </TableRow>
      {showHistory && (
        <TableRow>
          <TableCell colSpan={6}>
            <LeaveHistory leaveId={leave.id} />
          </TableCell>
        </TableRow>
      )}
    </>
  )
}

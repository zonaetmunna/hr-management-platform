"use client"

import { LEAVE_STATUS_LABELS, type LeaveStatusChange } from "@/components/leaves/leave-types"
import { useOrgApi } from "@/hooks/use-org-api"
import { format } from "date-fns"
import { useEffect, useState } from "react"

export function LeaveHistory({ leaveId }: { leaveId: string }) {
  const apiPath = useOrgApi()
  const [changes, setChanges] = useState<LeaveStatusChange[] | null>(null)

  useEffect(() => {
    fetch(apiPath(`/leaves/${leaveId}/history`))
      .then((response) => (response.ok ? response.json() : []))
      .then(setChanges)
  }, [apiPath, leaveId])

  if (!changes) return <p className="text-sm text-muted-foreground">Loading history...</p>

  return (
    <ol className="space-y-2 border-l pl-4 text-sm">
      {changes.map((change) => (
        <li key={change.id}>
          <span className="font-medium">{LEAVE_STATUS_LABELS[change.toStatus]}</span>
          <span className="text-muted-foreground">
            {" "}
            by {change.changedBy.name ?? "unknown"} on{" "}
            {format(new Date(change.createdAt), "MMM d, yyyy HH:mm")}
          </span>
          {change.note && <p className="text-muted-foreground">&ldquo;{change.note}&rdquo;</p>}
        </li>
      ))}
    </ol>
  )
}

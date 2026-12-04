import { RecordActionsMenu } from "@/components/dashboard/admin/list/record-actions-menu"
import { StatusPill } from "@/components/dashboard/admin/list/status-pill"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Calendar } from "lucide-react"
import { leavePolicies } from "@/components/dashboard/admin/leave-policies/mock-data"

export function PoliciesTable() {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Policy Name</TableHead>
            <TableHead>Days</TableHead>
            <TableHead>Accrual</TableHead>
            <TableHead>Carry Over</TableHead>
            <TableHead>Applicable To</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leavePolicies.map((policy) => (
            <TableRow key={policy.id}>
              <TableCell className="font-medium">{policy.name}</TableCell>
              <TableCell>{policy.days}</TableCell>
              <TableCell>{policy.accrual}</TableCell>
              <TableCell>{policy.carryOver}</TableCell>
              <TableCell>{policy.applicableTo}</TableCell>
              <TableCell>
                <StatusPill status={policy.status} />
              </TableCell>
              <TableCell className="text-right">
                <RecordActionsMenu
                  status={policy.status}
                  editLabel="Edit Policy"
                  deleteLabel="Delete Policy"
                  activateIcon={Calendar}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

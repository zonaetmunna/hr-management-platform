import { ListFooter } from "@/components/dashboard/admin/list/list-footer"
import { TableToolbar } from "@/components/shared/table-toolbar"
import { RecordActionsMenu } from "@/components/dashboard/admin/list/record-actions-menu"
import { StatusPill } from "@/components/dashboard/admin/list/status-pill"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DollarSign } from "lucide-react"
import { AddAllowanceDialog } from "@/components/dashboard/admin/salary-structures/add-allowance-dialog"
import { allowances } from "@/components/dashboard/admin/salary-structures/mock-data"

export function AllowancesTab() {
  return (
    <>
      <TableToolbar searchPlaceholder="Search allowances..." actions={<AddAllowanceDialog />} />

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Allowance Name</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Frequency</TableHead>
              <TableHead>Taxable</TableHead>
              <TableHead>Applicable To</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allowances.map((allowance) => (
              <TableRow key={allowance.id}>
                <TableCell className="font-medium">{allowance.name}</TableCell>
                <TableCell>{allowance.amount}</TableCell>
                <TableCell>{allowance.frequency}</TableCell>
                <TableCell>{allowance.taxable}</TableCell>
                <TableCell>{allowance.applicableTo}</TableCell>
                <TableCell>
                  <StatusPill status={allowance.status} />
                </TableCell>
                <TableCell className="text-right">
                  <RecordActionsMenu
                    status={allowance.status}
                    editLabel="Edit Allowance"
                    deleteLabel="Delete Allowance"
                    activateIcon={DollarSign}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ListFooter count={allowances.length} noun="allowances" />
    </>
  )
}

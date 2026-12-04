import { ListFooter } from "@/components/dashboard/admin/list/list-footer"
import { TableToolbar } from "@/components/shared/table-toolbar"
import { RecordActionsMenu } from "@/components/dashboard/admin/list/record-actions-menu"
import { StatusPill } from "@/components/dashboard/admin/list/status-pill"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DollarSign } from "lucide-react"
import { AddStructureDialog } from "@/components/dashboard/admin/salary-structures/add-structure-dialog"
import { salaryStructures } from "@/components/dashboard/admin/salary-structures/mock-data"

export function StructuresTab() {
  return (
    <>
      <TableToolbar searchPlaceholder="Search structures..." actions={<AddStructureDialog />} />

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Structure Name</TableHead>
              <TableHead>Min Salary</TableHead>
              <TableHead>Max Salary</TableHead>
              <TableHead>Currency</TableHead>
              <TableHead>Frequency</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {salaryStructures.map((structure) => (
              <TableRow key={structure.id}>
                <TableCell className="font-medium">{structure.name}</TableCell>
                <TableCell>{structure.minSalary}</TableCell>
                <TableCell>{structure.maxSalary}</TableCell>
                <TableCell>{structure.currency}</TableCell>
                <TableCell>{structure.frequency}</TableCell>
                <TableCell>{structure.department}</TableCell>
                <TableCell>
                  <StatusPill status={structure.status} />
                </TableCell>
                <TableCell className="text-right">
                  <RecordActionsMenu
                    status={structure.status}
                    editLabel="Edit Structure"
                    deleteLabel="Delete Structure"
                    activateIcon={DollarSign}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ListFooter count={salaryStructures.length} noun="structures" />
    </>
  )
}

"use client"

import { ListFooter } from "@/components/dashboard/admin/list/list-footer"
import { TableToolbar } from "@/components/shared/table-toolbar"
import { AddPolicyDialog } from "@/components/dashboard/admin/leave-policies/add-policy-dialog"
import { leavePolicies } from "@/components/dashboard/admin/leave-policies/mock-data"
import { PoliciesTable } from "@/components/dashboard/admin/leave-policies/policies-table"
import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"

export function LeavePolicies() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Leave Policies</h2>
          <p className="text-muted-foreground">Manage organization-wide leave policies and entitlements.</p>
        </div>
        <AddPolicyDialog />
      </div>

      <TableToolbar
        searchPlaceholder="Search policies..."
        actions={
          <Button variant="outline" size="sm">
            <Calendar className="mr-2 h-4 w-4" />
            Holiday Calendar
          </Button>
        }
      />

      <PoliciesTable />

      <ListFooter count={leavePolicies.length} noun="policies" />
    </div>
  )
}

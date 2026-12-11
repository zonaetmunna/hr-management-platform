"use client"

import { AddRecordDialog } from "@/components/dashboard/admin/list/add-record-dialog"
import { InputRow, SelectRow } from "@/components/dashboard/admin/list/field-rows"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"

const accrualOptions = [
  { value: "monthly", label: "Monthly" },
  { value: "quarterly", label: "Quarterly" },
  { value: "yearly", label: "Yearly" },
  { value: "na", label: "Not Applicable" },
]

const applicableToOptions = [
  { value: "all", label: "All Employees" },
  { value: "full-time", label: "Full-time Employees" },
  { value: "part-time", label: "Part-time Employees" },
  { value: "contract", label: "Contract Employees" },
  { value: "male", label: "Male Employees" },
  { value: "female", label: "Female Employees" },
]

export function AddPolicyDialog() {
  const [isProRated, setIsProRated] = useState(true)
  const [requiresApproval, setRequiresApproval] = useState(true)

  return (
    <AddRecordDialog
      triggerLabel="Add Policy"
      title="Add New Leave Policy"
      description="Create a new leave policy for your organization."
      saveLabel="Save Policy"
    >
      <InputRow id="policy-name" label="Policy Name" placeholder="e.g., Annual Leave" />
      <InputRow id="days" label="Days Per Year" type="number" min="0" />
      <SelectRow
        id="accrual"
        label="Accrual Basis"
        placeholder="Select accrual basis"
        options={accrualOptions}
      />
      <InputRow id="carry-over" label="Max Carry Over" type="number" min="0" />
      <SelectRow
        id="applicable-to"
        label="Applicable To"
        placeholder="Select employee group"
        options={applicableToOptions}
      />
      <div className="grid grid-cols-4 items-center gap-4">
        <div className="text-right">
          <Label htmlFor="pro-rated">Pro-rated for new joiners</Label>
        </div>
        <div className="col-span-3 flex items-center space-x-2">
          <Switch id="pro-rated" checked={isProRated} onCheckedChange={setIsProRated} />
          <Label htmlFor="pro-rated">Enabled</Label>
        </div>
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <div className="text-right">
          <Label htmlFor="requires-approval">Requires Approval</Label>
        </div>
        <div className="col-span-3 flex items-center space-x-2">
          <Switch id="requires-approval" checked={requiresApproval} onCheckedChange={setRequiresApproval} />
          <Label htmlFor="requires-approval">Enabled</Label>
        </div>
      </div>
      <div className="grid grid-cols-4 items-start gap-4">
        <Label htmlFor="description" className="text-right pt-2">
          Description
        </Label>
        <Textarea
          id="description"
          placeholder="Enter policy description and details"
          className="col-span-3"
          rows={3}
        />
      </div>
    </AddRecordDialog>
  )
}

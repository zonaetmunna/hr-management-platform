import { AddRecordDialog } from "@/components/dashboard/admin/list/add-record-dialog"
import { InputRow, SelectRow } from "@/components/dashboard/admin/list/field-rows"

const frequencyOptions = [
  { value: "monthly", label: "Monthly" },
  { value: "quarterly", label: "Quarterly" },
  { value: "biannual", label: "Bi-annual" },
  { value: "annual", label: "Annual" },
  { value: "onetime", label: "One-time" },
]

const taxableOptions = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
]

const applicableToOptions = [
  { value: "all", label: "All Employees" },
  { value: "executive", label: "Executive" },
  { value: "management", label: "Management" },
  { value: "staff", label: "Staff" },
]

export function AddAllowanceDialog() {
  return (
    <AddRecordDialog
      triggerLabel="Add Allowance"
      title="Add New Allowance"
      description="Create a new allowance or benefit."
      saveLabel="Save Allowance"
    >
      <InputRow id="allowance-name" label="Allowance Name" placeholder="e.g., Housing Allowance" />
      <InputRow id="amount" label="Amount" type="number" min="0" />
      <SelectRow id="frequency" label="Frequency" placeholder="Select frequency" options={frequencyOptions} />
      <SelectRow id="taxable" label="Taxable" placeholder="Select option" options={taxableOptions} />
      <SelectRow
        id="applicable-to"
        label="Applicable To"
        placeholder="Select employee group"
        options={applicableToOptions}
      />
    </AddRecordDialog>
  )
}

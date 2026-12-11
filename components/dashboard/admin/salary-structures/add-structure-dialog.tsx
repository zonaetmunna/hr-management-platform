import { AddRecordDialog } from "@/components/dashboard/admin/list/add-record-dialog"
import { InputRow, SelectRow } from "@/components/dashboard/admin/list/field-rows"

const currencyOptions = [
  { value: "usd", label: "USD" },
  { value: "eur", label: "EUR" },
  { value: "gbp", label: "GBP" },
  { value: "jpy", label: "JPY" },
  { value: "cad", label: "CAD" },
]

const frequencyOptions = [
  { value: "hourly", label: "Hourly" },
  { value: "weekly", label: "Weekly" },
  { value: "biweekly", label: "Bi-weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "annual", label: "Annual" },
]

const departmentOptions = [
  { value: "all", label: "All Departments" },
  { value: "engineering", label: "Engineering" },
  { value: "marketing", label: "Marketing" },
  { value: "sales", label: "Sales" },
  { value: "hr", label: "Human Resources" },
  { value: "finance", label: "Finance" },
]

export function AddStructureDialog() {
  return (
    <AddRecordDialog
      triggerLabel="Add Structure"
      title="Add New Salary Structure"
      description="Create a new salary structure or grade."
      saveLabel="Save Structure"
    >
      <InputRow id="structure-name" label="Structure Name" placeholder="e.g., Senior Developer" />
      <InputRow id="min-salary" label="Minimum Salary" type="number" min="0" />
      <InputRow id="max-salary" label="Maximum Salary" type="number" min="0" />
      <SelectRow id="currency" label="Currency" placeholder="Select currency" options={currencyOptions} />
      <SelectRow id="frequency" label="Frequency" placeholder="Select frequency" options={frequencyOptions} />
      <SelectRow
        id="department"
        label="Department"
        placeholder="Select department"
        options={departmentOptions}
      />
    </AddRecordDialog>
  )
}

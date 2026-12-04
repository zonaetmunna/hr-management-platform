import { PayrollManagement } from "@/components/dashboard/hr/payroll-management"
import { PayrollExportButton } from "@/components/payroll/payroll-export-button"

export default function PayrollPage() {
  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <PayrollExportButton />
      </div>
      <PayrollManagement />
    </div>
  )
}

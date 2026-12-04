"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useOrgApi } from "@/hooks/use-org-api"
import { format, subMonths } from "date-fns"
import { Download } from "lucide-react"
import { useState } from "react"

export function PayrollExportButton() {
  const apiPath = useOrgApi()
  const [month, setMonth] = useState(() => format(subMonths(new Date(), 1), "yyyy-MM"))

  return (
    <div className="flex items-center gap-2">
      <Input type="month" value={month} onChange={(e) => setMonth(e.target.value)} className="w-40" />
      <Button asChild variant="outline">
        <a href={apiPath(`/payroll/export?month=${month}`)}>
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </a>
      </Button>
    </div>
  )
}

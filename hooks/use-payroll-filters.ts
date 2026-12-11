"use client"

import { useState } from "react"

interface FilterablePayrollRecord {
  department: string
  status: string
}

export function usePayrollFilters<T extends FilterablePayrollRecord>(records: T[]) {
  const [department, setDepartment] = useState<string>("all")
  const [payrollStatus, setPayrollStatus] = useState<string>("all")

  const filteredPayroll =
    department === "all" && payrollStatus === "all"
      ? records
      : records.filter((record) => {
          const departmentMatch =
            department === "all" || record.department.toLowerCase() === department.toLowerCase()
          const statusMatch =
            payrollStatus === "all" || record.status.toLowerCase() === payrollStatus.toLowerCase()
          return departmentMatch && statusMatch
        })

  return { department, setDepartment, payrollStatus, setPayrollStatus, filteredPayroll }
}

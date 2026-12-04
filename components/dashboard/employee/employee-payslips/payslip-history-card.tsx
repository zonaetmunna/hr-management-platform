import { StatusBadge, type StatusTone } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { formatCurrency } from "@/lib/format"
import { format } from "date-fns"
import { Download, FileText } from "lucide-react"

import type { Payslip } from "@/components/dashboard/employee/employee-payslips/types"

const STATUS_TONES: Record<string, StatusTone> = {
  Paid: "success",
  Processing: "info",
  Pending: "warning",
}

interface PayslipHistoryCardProps {
  year: string
  payslips: Payslip[]
  isLoading: boolean
  onDownload: (payslipId: string) => void
}

export function PayslipHistoryCard({ year, payslips, isLoading, onDownload }: PayslipHistoryCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payslip History</CardTitle>
        <CardDescription>All your payslips for {year}</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center p-6">
            <p>Loading payslips...</p>
          </div>
        ) : payslips.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-6">
            <FileText className="h-10 w-10 text-muted-foreground" />
            <p className="mt-2 text-sm text-muted-foreground">No payslips found for {year}</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Payslip ID</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead>Gross Amount</TableHead>
                <TableHead>Deductions</TableHead>
                <TableHead>Net Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payslips.map((payslip) => (
                <TableRow key={payslip.id}>
                  <TableCell className="font-medium">{payslip.id}</TableCell>
                  <TableCell>{payslip.period}</TableCell>
                  <TableCell>{format(payslip.issueDate, "MMM d, yyyy")}</TableCell>
                  <TableCell>{formatCurrency(payslip.grossAmount)}</TableCell>
                  <TableCell>{formatCurrency(payslip.deductions)}</TableCell>
                  <TableCell>{formatCurrency(payslip.netAmount)}</TableCell>
                  <TableCell>
                    <StatusBadge tone={STATUS_TONES[payslip.status] ?? "neutral"}>{payslip.status}</StatusBadge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onDownload(payslip.id)}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}

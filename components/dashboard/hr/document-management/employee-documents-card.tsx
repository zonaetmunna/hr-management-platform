import { RowActionsMenu } from "@/components/shared/row-actions-menu"
import { SummaryFooter } from "@/components/dashboard/hr/shared/summary-footer"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getInitials } from "@/lib/format"
import { CheckCircle, Download, Eye, Trash2, Upload } from "lucide-react"
import { DocumentFileIcon } from "@/components/dashboard/hr/document-management/document-file-icon"
import type { EmployeeDocumentGroup } from "@/components/dashboard/hr/document-management/mock-data"

export function EmployeeDocumentsCard({ group }: { group: EmployeeDocumentGroup }) {
  const { employee, documents } = group
  const verifiedCount = documents.filter((doc) => doc.status === "Verified").length

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4 pb-2">
        <Avatar className="h-10 w-10">
          <AvatarImage src={employee.avatar} alt={employee.name} />
          <AvatarFallback>{getInitials(employee.name)}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle>{employee.name}</CardTitle>
          <CardDescription>{employee.email}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Document Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Upload Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {documents.map((doc) => (
              <TableRow key={doc.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <DocumentFileIcon />
                    <span className="font-medium">{doc.name}</span>
                  </div>
                </TableCell>
                <TableCell>{doc.type}</TableCell>
                <TableCell>{doc.size}</TableCell>
                <TableCell>{new Date(doc.uploadDate).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={
                      doc.status === "Verified"
                        ? "border-green-500 text-green-500"
                        : "border-amber-500 text-amber-500"
                    }
                  >
                    {doc.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <RowActionsMenu>
                    <DropdownMenuItem>
                      <Eye className="mr-2 h-4 w-4" />
                      View
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </DropdownMenuItem>
                    {doc.status === "Pending" && (
                      <DropdownMenuItem>
                        <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                        Verify
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-red-600">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </RowActionsMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
      <SummaryFooter
        title="Document Status"
        description={
          <>
            {verifiedCount} of {documents.length} documents verified
          </>
        }
        action={
          <Button variant="outline" size="sm">
            <Upload className="mr-2 h-4 w-4" />
            Upload Document
          </Button>
        }
      />
    </Card>
  )
}

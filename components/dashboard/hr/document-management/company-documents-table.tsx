import { RowActionsMenu } from "@/components/shared/row-actions-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getInitials } from "@/lib/format"
import { Download, Edit, Eye, Lock, Share2, Trash2, Users } from "lucide-react"
import { DocumentFileIcon } from "@/components/dashboard/hr/document-management/document-file-icon"
import type { CompanyDocument } from "@/components/dashboard/hr/document-management/mock-data"

export function CompanyDocumentsTable({ documents }: { documents: CompanyDocument[] }) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Size</TableHead>
            <TableHead>Uploaded By</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Access</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {documents.map((document) => {
            const AccessIcon = document.access === "HR Only" ? Lock : Users
            return (
              <TableRow key={document.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <DocumentFileIcon />
                    <div>
                      <div className="font-medium">{document.name}</div>
                      <div className="text-xs text-muted-foreground">{document.type}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{document.category}</TableCell>
                <TableCell>{document.size}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={document.uploadedBy.avatar} alt={document.uploadedBy.name} />
                      <AvatarFallback>{getInitials(document.uploadedBy.name)}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{document.uploadedBy.name}</span>
                  </div>
                </TableCell>
                <TableCell>{new Date(document.uploadDate).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <AccessIcon className="h-3 w-3" />
                    <span>{document.access}</span>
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
                    <DropdownMenuItem>
                      <Share2 className="mr-2 h-4 w-4" />
                      Share
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Details
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </RowActionsMenu>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}

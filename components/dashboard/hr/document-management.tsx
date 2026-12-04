"use client"

import { TableToolbar } from "@/components/shared/table-toolbar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"
import { CompanyDocumentsTable } from "@/components/dashboard/hr/document-management/company-documents-table"
import { CreateFolderDialog } from "@/components/dashboard/hr/document-management/create-folder-dialog"
import { DocumentCategoriesCard } from "@/components/dashboard/hr/document-management/document-categories-card"
import { EmployeeDocumentsCard } from "@/components/dashboard/hr/document-management/employee-documents-card"
import { documents, employeeDocuments } from "@/components/dashboard/hr/document-management/mock-data"
import { RecentActivityCard } from "@/components/dashboard/hr/document-management/recent-activity-card"
import { StorageUsageCard } from "@/components/dashboard/hr/document-management/storage-usage-card"
import { UploadDocumentDialog } from "@/components/dashboard/hr/document-management/upload-document-dialog"

export function DocumentManagement() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredDocuments =
    selectedCategory === "all"
      ? documents
      : documents.filter((doc) => doc.category.toLowerCase() === selectedCategory.toLowerCase())

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Document Management</h2>
          <p className="text-muted-foreground">Manage and organize company and employee documents.</p>
        </div>
        <div className="flex items-center gap-2">
          <CreateFolderDialog />
          <UploadDocumentDialog />
        </div>
      </div>

      <Tabs defaultValue="company" className="space-y-4">
        <TabsList>
          <TabsTrigger value="company">Company Documents</TabsTrigger>
          <TabsTrigger value="employee">Employee Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="company" className="space-y-4">
          <TableToolbar searchPlaceholder="Search documents...">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="policies">Policies</SelectItem>
                <SelectItem value="hr">HR</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="general">General</SelectItem>
              </SelectContent>
            </Select>
          </TableToolbar>
          <CompanyDocumentsTable documents={filteredDocuments} />
        </TabsContent>

        <TabsContent value="employee" className="space-y-4">
          <TableToolbar searchPlaceholder="Search employees..." />
          <div className="space-y-6">
            {employeeDocuments.map((group) => (
              <EmployeeDocumentsCard key={group.id} group={group} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <div className="grid gap-4 md:grid-cols-3">
        <DocumentCategoriesCard />
        <RecentActivityCard />
        <StorageUsageCard />
      </div>
    </div>
  )
}

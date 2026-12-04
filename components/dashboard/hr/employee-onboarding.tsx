"use client"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { UserPlus } from "lucide-react"
import { useState } from "react"
import { ChecklistTab } from "@/components/dashboard/hr/employee-onboarding/checklist-tab"
import { DocumentsTab } from "@/components/dashboard/hr/employee-onboarding/documents-tab"
import { onboardingEmployees } from "@/components/dashboard/hr/employee-onboarding/mock-data"
import { NotesTab } from "@/components/dashboard/hr/employee-onboarding/notes-tab"
import { OnboardingEmployeeList } from "@/components/dashboard/hr/employee-onboarding/onboarding-employee-list"
import { OnboardingTemplatesCard } from "@/components/dashboard/hr/employee-onboarding/onboarding-templates-card"
import { OverviewTab } from "@/components/dashboard/hr/employee-onboarding/overview-tab"
import { SelectedEmployeeCard } from "@/components/dashboard/hr/employee-onboarding/selected-employee-card"

export function EmployeeOnboarding() {
  const [selectedEmployee, setSelectedEmployee] = useState(onboardingEmployees[0])
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Employee Onboarding</h2>
          <p className="text-muted-foreground">Manage and track employee onboarding processes.</p>
        </div>
        <Button>
          <UserPlus className="mr-2 h-4 w-4" />
          New Onboarding
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        <OnboardingEmployeeList selectedId={selectedEmployee.id} onSelect={setSelectedEmployee} />

        <div className="md:col-span-4 space-y-6">
          {selectedEmployee && (
            <>
              <SelectedEmployeeCard employee={selectedEmployee} />

              <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="checklist">Checklist</TabsTrigger>
                  <TabsTrigger value="documents">Documents</TabsTrigger>
                  <TabsTrigger value="notes">Notes</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  <OverviewTab employee={selectedEmployee} />
                </TabsContent>
                <TabsContent value="checklist" className="space-y-4">
                  <ChecklistTab />
                </TabsContent>
                <TabsContent value="documents" className="space-y-4">
                  <DocumentsTab />
                </TabsContent>
                <TabsContent value="notes" className="space-y-4">
                  <NotesTab />
                </TabsContent>
              </Tabs>
            </>
          )}
        </div>
      </div>

      <OnboardingTemplatesCard />
    </div>
  )
}

"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AllowancesTab } from "@/components/dashboard/admin/salary-structures/allowances-tab"
import { StructuresTab } from "@/components/dashboard/admin/salary-structures/structures-tab"

export function SalaryStructures() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Salary Structures</h2>
          <p className="text-muted-foreground">Manage salary structures, grades, and allowances.</p>
        </div>
      </div>

      <Tabs defaultValue="structures" className="space-y-4">
        <TabsList>
          <TabsTrigger value="structures">Salary Structures</TabsTrigger>
          <TabsTrigger value="allowances">Allowances & Benefits</TabsTrigger>
        </TabsList>

        <TabsContent value="structures" className="space-y-4">
          <StructuresTab />
        </TabsContent>

        <TabsContent value="allowances" className="space-y-4">
          <AllowancesTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}

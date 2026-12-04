"use client"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AdvancedTab } from "@/components/dashboard/admin/system-settings/advanced-tab"
import { GeneralTab } from "@/components/dashboard/admin/system-settings/general-tab"
import { NotificationsTab } from "@/components/dashboard/admin/system-settings/notifications-tab"
import { SecurityTab } from "@/components/dashboard/admin/system-settings/security-tab"

export function SystemSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">System Settings</h2>
        <p className="text-muted-foreground">Configure and manage system-wide settings.</p>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
        </TabsList>

        <GeneralTab />
        <NotificationsTab />
        <SecurityTab />
        <AdvancedTab />
      </Tabs>
    </div>
  )
}

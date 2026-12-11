"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TabsContent } from "@/components/ui/tabs"
import { SaveButton, SettingsCard } from "@/components/dashboard/admin/system-settings/settings-card"
import {
  SettingField,
  SettingSelect,
  SettingSwitch,
} from "@/components/dashboard/admin/system-settings/setting-fields"
import { SystemInfoGrid } from "@/components/dashboard/admin/system-settings/system-info-grid"
import { Database, Server } from "lucide-react"
import { useState } from "react"

const backupFrequencyOptions = [
  { value: "hourly", label: "Hourly" },
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
]

export function AdvancedTab() {
  const [maintenanceMode, setMaintenanceMode] = useState(false)
  const [debugMode, setDebugMode] = useState(false)

  return (
    <TabsContent value="advanced" className="space-y-4">
      <SettingsCard
        title="Advanced Settings"
        description="Configure advanced system options."
        footer={<SaveButton />}
      >
        <SettingSwitch
          id="maintenance-mode"
          label="Maintenance Mode"
          hint="Put the system in maintenance mode"
          checked={maintenanceMode}
          onCheckedChange={setMaintenanceMode}
        />
        <SettingSwitch
          id="debug-mode"
          label="Debug Mode"
          hint="Enable detailed error logging"
          checked={debugMode}
          onCheckedChange={setDebugMode}
        />
        <SettingSelect
          id="backup-frequency"
          label="Database Backup Frequency"
          defaultValue="daily"
          placeholder="Select frequency"
          options={backupFrequencyOptions}
        />
        <SettingField id="log-retention" label="Log Retention (days)">
          <Input id="log-retention" type="number" defaultValue="30" />
        </SettingField>
      </SettingsCard>

      <SettingsCard
        title="System Information"
        description="View current system information."
        footer={
          <>
            <Button variant="outline">
              <Server className="mr-2 h-4 w-4" />
              System Diagnostics
            </Button>
            <Button variant="outline" className="ml-2">
              <Database className="mr-2 h-4 w-4" />
              Database Tools
            </Button>
          </>
        }
      >
        <SystemInfoGrid />
      </SettingsCard>
    </TabsContent>
  )
}

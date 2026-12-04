"use client"

import { Input } from "@/components/ui/input"
import { TabsContent } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { SaveButton, SettingsCard } from "@/components/dashboard/admin/system-settings/settings-card"
import {
  SettingField,
  SettingSelect,
  SettingSwitch,
} from "@/components/dashboard/admin/system-settings/setting-fields"
import { useState } from "react"

const templateOptions = [
  { value: "welcome", label: "Welcome Email" },
  { value: "password-reset", label: "Password Reset" },
  { value: "leave-approval", label: "Leave Approval" },
  { value: "payslip", label: "Payslip Notification" },
]

// Literal "\n" on purpose: this text used to be a JSX attribute string, which never unescaped it
const welcomeEmailBody =
  "Dear {{name}},\\n\\nWelcome to Acme Corporation! We're excited to have you on board.\\n\\nYour account has been created with the following details:\\nUsername: {{email}}\\n\\nPlease log in and complete your profile setup.\\n\\nBest regards,\\nThe HR Team"

export function NotificationsTab() {
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [pushNotifications, setPushNotifications] = useState(true)
  const [systemUpdates, setSystemUpdates] = useState(true)

  return (
    <TabsContent value="notifications" className="space-y-4">
      <SettingsCard
        title="Notification Settings"
        description="Configure system-wide notification preferences."
        footer={<SaveButton />}
      >
        <SettingSwitch
          id="email-notifications"
          label="Email Notifications"
          hint="Receive notifications via email"
          checked={emailNotifications}
          onCheckedChange={setEmailNotifications}
        />
        <SettingSwitch
          id="push-notifications"
          label="Push Notifications"
          hint="Receive in-app notifications"
          checked={pushNotifications}
          onCheckedChange={setPushNotifications}
        />
        <SettingSwitch
          id="system-updates"
          label="System Updates"
          hint="Receive notifications about system updates"
          checked={systemUpdates}
          onCheckedChange={setSystemUpdates}
        />
      </SettingsCard>

      <SettingsCard
        title="Email Templates"
        description="Customize system email templates."
        footer={<SaveButton label="Save Template" />}
      >
        <SettingSelect
          id="template-type"
          label="Template Type"
          defaultValue="welcome"
          placeholder="Select template"
          options={templateOptions}
        />
        <SettingField id="email-subject" label="Email Subject">
          <Input id="email-subject" defaultValue="Welcome to Acme HR System" />
        </SettingField>
        <SettingField id="email-body" label="Email Body">
          <Textarea id="email-body" className="min-h-[200px]" defaultValue={welcomeEmailBody} />
        </SettingField>
      </SettingsCard>
    </TabsContent>
  )
}

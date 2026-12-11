import { Input } from "@/components/ui/input"
import { TabsContent } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { SaveButton, SettingsCard } from "@/components/dashboard/admin/system-settings/settings-card"
import {
  SettingField,
  SettingSelect,
  SettingSwitch,
} from "@/components/dashboard/admin/system-settings/setting-fields"

const passwordPolicyOptions = [
  { value: "basic", label: "Basic (8+ characters)" },
  { value: "medium", label: "Medium (8+ chars, letters & numbers)" },
  { value: "strong", label: "Strong (8+ chars, upper/lowercase, numbers, symbols)" },
]

export function SecurityTab() {
  return (
    <TabsContent value="security" className="space-y-4">
      <SettingsCard
        title="Security Settings"
        description="Configure system security options."
        footer={<SaveButton />}
      >
        <SettingSelect
          id="password-policy"
          label="Password Policy"
          defaultValue="strong"
          placeholder="Select policy"
          options={passwordPolicyOptions}
        />
        <SettingField id="session-timeout" label="Session Timeout (minutes)">
          <Input id="session-timeout" type="number" defaultValue="30" />
        </SettingField>
        <SettingField id="login-attempts" label="Max Failed Login Attempts">
          <Input id="login-attempts" type="number" defaultValue="5" />
        </SettingField>
        <SettingSwitch
          id="two-factor"
          label="Two-Factor Authentication"
          hint="Require 2FA for all admin accounts"
          defaultChecked
        />
      </SettingsCard>

      <SettingsCard
        title="Access Control"
        description="Manage system access and permissions."
        footer={<SaveButton />}
      >
        <SettingField id="ip-restrictions" label="IP Restrictions">
          <Textarea
            id="ip-restrictions"
            placeholder="Enter allowed IP addresses, one per line"
            className="min-h-[100px]"
          />
          <p className="text-xs text-muted-foreground">Leave empty to allow access from any IP address.</p>
        </SettingField>
        <SettingSwitch
          id="audit-logging"
          label="Audit Logging"
          hint="Log all user actions in the system"
          defaultChecked
        />
      </SettingsCard>
    </TabsContent>
  )
}

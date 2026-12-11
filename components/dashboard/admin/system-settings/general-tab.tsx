import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TabsContent } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { SaveButton, SettingsCard } from "@/components/dashboard/admin/system-settings/settings-card"
import { SettingField, SettingSelect } from "@/components/dashboard/admin/system-settings/setting-fields"
import { Settings } from "lucide-react"

const timezoneOptions = [
  { value: "utc", label: "UTC (GMT+0)" },
  { value: "est", label: "Eastern Time (GMT-5)" },
  { value: "cst", label: "Central Time (GMT-6)" },
  { value: "mst", label: "Mountain Time (GMT-7)" },
  { value: "pst", label: "Pacific Time (GMT-8)" },
]

const dateFormatOptions = [
  { value: "mdy", label: "MM/DD/YYYY" },
  { value: "dmy", label: "DD/MM/YYYY" },
  { value: "ymd", label: "YYYY/MM/DD" },
]

const languageOptions = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "zh", label: "Chinese" },
]

export function GeneralTab() {
  return (
    <TabsContent value="general" className="space-y-4">
      <SettingsCard
        title="General Settings"
        description="Manage basic system configuration."
        footer={<SaveButton />}
      >
        <SettingField id="company-name" label="Company Name">
          <Input id="company-name" defaultValue="Acme Corporation" />
        </SettingField>
        <SettingField id="system-email" label="System Email">
          <Input id="system-email" type="email" defaultValue="system@acmecorp.com" />
        </SettingField>
        <SettingSelect
          id="timezone"
          label="Timezone"
          defaultValue="utc"
          placeholder="Select timezone"
          options={timezoneOptions}
        />
        <SettingSelect
          id="date-format"
          label="Date Format"
          defaultValue="mdy"
          placeholder="Select date format"
          options={dateFormatOptions}
        />
        <SettingSelect
          id="language"
          label="Default Language"
          defaultValue="en"
          placeholder="Select language"
          options={languageOptions}
        />
      </SettingsCard>

      <SettingsCard
        title="Company Information"
        description="Update your company details."
        footer={<SaveButton />}
      >
        <SettingField id="company-address" label="Company Address">
          <Textarea id="company-address" defaultValue="123 Main St, San Francisco, CA 94105" />
        </SettingField>
        <SettingField id="company-phone" label="Company Phone">
          <Input id="company-phone" defaultValue="+1 (555) 123-4567" />
        </SettingField>
        <SettingField id="company-website" label="Company Website">
          <Input id="company-website" defaultValue="https://acmecorp.com" />
        </SettingField>
        <SettingField id="company-logo" label="Company Logo">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-md border flex items-center justify-center">
              <Settings className="h-8 w-8 text-muted-foreground" />
            </div>
            <Button variant="outline">Upload New Logo</Button>
          </div>
        </SettingField>
      </SettingsCard>
    </TabsContent>
  )
}

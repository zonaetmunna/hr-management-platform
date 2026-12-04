import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import type { ComponentProps, ReactNode } from "react"

interface SettingFieldProps {
  id: string
  label: string
  children: ReactNode
}

export function SettingField({ id, label, children }: SettingFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  )
}

interface SettingSelectProps {
  id: string
  label: string
  defaultValue: string
  placeholder: string
  options: { value: string; label: string }[]
}

export function SettingSelect({ id, label, defaultValue, placeholder, options }: SettingSelectProps) {
  return (
    <SettingField id={id} label={label}>
      <Select defaultValue={defaultValue}>
        <SelectTrigger>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </SettingField>
  )
}

interface SettingSwitchProps extends ComponentProps<typeof Switch> {
  id: string
  label: string
  hint: string
}

export function SettingSwitch({ id, label, hint, ...switchProps }: SettingSwitchProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="space-y-0.5">
        <Label htmlFor={id}>{label}</Label>
        <p className="text-sm text-muted-foreground">{hint}</p>
      </div>
      <Switch id={id} {...switchProps} />
    </div>
  )
}

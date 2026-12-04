import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { ComponentProps } from "react"

interface FieldRowProps {
  id: string
  label: string
}

export function InputRow({ id, label, ...inputProps }: FieldRowProps & ComponentProps<typeof Input>) {
  return (
    <div className="grid grid-cols-4 items-center gap-4">
      <Label htmlFor={id} className="text-right">
        {label}
      </Label>
      <Input id={id} className="col-span-3" {...inputProps} />
    </div>
  )
}

interface SelectRowProps extends FieldRowProps {
  placeholder: string
  options: { value: string; label: string }[]
}

export function SelectRow({ id, label, placeholder, options }: SelectRowProps) {
  return (
    <div className="grid grid-cols-4 items-center gap-4">
      <Label htmlFor={id} className="text-right">
        {label}
      </Label>
      <Select>
        <SelectTrigger className="col-span-3">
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
    </div>
  )
}

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function AccessLevelSelect() {
  return (
    <Select>
      <SelectTrigger className="col-span-3">
        <SelectValue placeholder="Select access level" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All Employees</SelectItem>
        <SelectItem value="hr">HR Only</SelectItem>
        <SelectItem value="management">Management Only</SelectItem>
        <SelectItem value="hr-management">HR & Management</SelectItem>
      </SelectContent>
    </Select>
  )
}

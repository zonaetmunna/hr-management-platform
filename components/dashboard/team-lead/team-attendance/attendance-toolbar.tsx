import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Download, Filter, Search } from "lucide-react"
import { STATUS_FILTER_OPTIONS } from "@/components/dashboard/team-lead/team-attendance/attendance-status"

interface AttendanceToolbarProps {
  attendanceStatus: string
  onStatusChange: (status: string) => void
}

export function AttendanceToolbar({ attendanceStatus, onStatusChange }: AttendanceToolbarProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 w-full max-w-sm">
        <Search className="h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search team members..." />
      </div>
      <div className="flex items-center gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              {attendanceStatus === "all" ? "All Status" : attendanceStatus}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[200px] p-0" align="end">
            <div className="p-2">
              {STATUS_FILTER_OPTIONS.map(({ value, label, icon: Icon, className }) => (
                <div
                  key={value}
                  className="flex items-center gap-2 rounded-md px-2 py-1 hover:bg-muted cursor-pointer"
                  onClick={() => onStatusChange(value)}
                >
                  {Icon && <Icon className={`h-4 w-4 ${className}`} />}
                  <span className="text-sm">{label}</span>
                </div>
              ))}
            </div>
          </PopoverContent>
        </Popover>
        <Button variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>
    </div>
  )
}

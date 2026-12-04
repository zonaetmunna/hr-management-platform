import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { getInitials } from "@/lib/format"

interface EmployeeAvatarCellProps {
  employee: { name: string; email: string; avatar: string }
}

export function EmployeeAvatarCell({ employee }: EmployeeAvatarCellProps) {
  return (
    <div className="flex items-center gap-2">
      <Avatar className="h-8 w-8">
        <AvatarImage src={employee.avatar} alt={employee.name} />
        <AvatarFallback>{getInitials(employee.name)}</AvatarFallback>
      </Avatar>
      <div>
        <div className="font-medium">{employee.name}</div>
        <div className="text-xs text-muted-foreground">{employee.email}</div>
      </div>
    </div>
  )
}

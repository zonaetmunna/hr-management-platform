import { RowActionsMenu } from "@/components/shared/row-actions-menu"
import { DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Edit, Trash2, type LucideIcon } from "lucide-react"

interface RecordActionsMenuProps {
  status: string
  editLabel: string
  deleteLabel: string
  activateIcon: LucideIcon
}

export function RecordActionsMenu({
  status,
  editLabel,
  deleteLabel,
  activateIcon: ActivateIcon,
}: RecordActionsMenuProps) {
  return (
    <RowActionsMenu>
      <DropdownMenuItem>
        <Edit className="mr-2 h-4 w-4" />
        {editLabel}
      </DropdownMenuItem>
      <DropdownMenuItem>
        {status === "Active" ? (
          <>
            <Trash2 className="mr-2 h-4 w-4 text-red-500" />
            <span className="text-red-500">Deactivate</span>
          </>
        ) : (
          <>
            <ActivateIcon className="mr-2 h-4 w-4 text-green-500" />
            <span className="text-green-500">Activate</span>
          </>
        )}
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem className="text-red-600">
        <Trash2 className="mr-2 h-4 w-4" />
        {deleteLabel}
      </DropdownMenuItem>
    </RowActionsMenu>
  )
}

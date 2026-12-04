"use client"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ShieldCheck } from "lucide-react"
import { useState } from "react"
import { permissionGroups } from "@/components/dashboard/role-management/mock-data"

export function AddRoleDialog() {
  const [isAddRoleOpen, setIsAddRoleOpen] = useState(false)

  return (
    <Dialog open={isAddRoleOpen} onOpenChange={setIsAddRoleOpen}>
      <DialogTrigger asChild>
        <Button>
          <ShieldCheck className="mr-2 h-4 w-4" />
          Add Role
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add New Role</DialogTitle>
          <DialogDescription>Create a new role with specific permissions.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="role-name" className="text-right">
              Role Name
            </Label>
            <Input id="role-name" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="role-description" className="text-right">
              Description
            </Label>
            <Textarea id="role-description" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 gap-4">
            <Label className="text-right pt-2">Permissions</Label>
            <div className="col-span-3 grid grid-cols-2 gap-4">
              {permissionGroups.map((group) => (
                <div key={group.title} className="space-y-2">
                  <h4 className="font-medium">{group.title}</h4>
                  <div className="space-y-2">
                    {group.permissions.map((permission) => (
                      <div key={permission.id} className="flex items-center space-x-2">
                        <Checkbox id={permission.id} />
                        <Label htmlFor={permission.id}>{permission.label}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsAddRoleOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setIsAddRoleOpen(false)}>Save Role</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

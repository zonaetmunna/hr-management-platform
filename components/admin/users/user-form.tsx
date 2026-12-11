"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Form } from "@/components/ui/form"
import { useUserForm } from "@/hooks/use-user-form"
import { UserAccessFields } from "@/components/admin/users/user-form/user-access-fields"
import { UserAccountFields } from "@/components/admin/users/user-form/user-account-fields"
import type { EditableUser } from "@/components/admin/users/user-form/user-form-schema"

interface UserFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  user: EditableUser | null
  onSuccess: () => void
}

export function UserForm({ open, onOpenChange, user, onSuccess }: UserFormProps) {
  const { form, departments, loading, error, isEditing, onSubmit } = useUserForm({
    user,
    onOpenChange,
    onSuccess,
  })

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit User" : "Add User"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <UserAccountFields form={form} isEditing={isEditing} />
            <UserAccessFields form={form} departments={departments} />
            {error && <div className="text-red-500 text-sm">{error}</div>}
            <DialogFooter>
              <Button type="submit" disabled={loading}>
                {loading ? "Saving..." : isEditing ? "Update User" : "Create User"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

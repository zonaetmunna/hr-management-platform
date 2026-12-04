"use client"

import { SalaryStructureFormFields } from "@/components/admin/salary-structures/salary-structure-form-fields"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Form } from "@/components/ui/form"
import { useDepartments } from "@/hooks/use-departments"
import { useSalaryStructureForm } from "@/hooks/use-salary-structure-form"
import type { SalaryStructure } from "@/hooks/use-salary-structures"

interface SalaryStructureFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  structure: SalaryStructure | null
}

export function SalaryStructureForm({ open, onOpenChange, structure }: SalaryStructureFormProps) {
  const { form, isLoading, onSubmit } = useSalaryStructureForm(structure, onOpenChange)
  const { data: departments = [] } = useDepartments()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{structure ? "Edit Salary Structure" : "Add Salary Structure"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <SalaryStructureFormFields control={form.control} departments={departments} />
            <div className="flex justify-end space-x-2">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Saving..." : structure ? "Update" : "Create"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

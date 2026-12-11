"use client"

import {
  SalaryStructure,
  useCreateSalaryStructure,
  useUpdateSalaryStructure,
} from "@/hooks/use-salary-structures"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"
import * as z from "zod"

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  baseSalary: z.coerce.number().int().min(1, "Base salary must be at least 1"),
  maxSalary: z.coerce.number().int().min(1, "Max salary must be at least 1"),
  bonusPercentage: z.coerce
    .number()
    .int()
    .min(0, "Bonus percentage must be at least 0")
    .max(100, "Bonus percentage cannot exceed 100"),
  paymentFrequency: z.string().min(1, "Payment frequency is required"),
  allowances: z.string(),
  departmentId: z.string().min(1, "Department is required"),
})

export type SalaryStructureFormValues = z.infer<typeof formSchema>

const emptyValues: SalaryStructureFormValues = {
  name: "",
  baseSalary: 0,
  maxSalary: 0,
  bonusPercentage: 0,
  paymentFrequency: "monthly",
  allowances: "",
  departmentId: "",
}

export function useSalaryStructureForm(
  structure: SalaryStructure | null,
  onOpenChange: (open: boolean) => void,
) {
  const createSalaryStructure = useCreateSalaryStructure()
  const updateSalaryStructure = useUpdateSalaryStructure(structure?.id || "")

  const isLoading = createSalaryStructure.isPending || updateSalaryStructure.isPending

  const form = useForm<SalaryStructureFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: emptyValues,
  })

  useEffect(() => {
    if (structure) {
      form.reset({
        name: structure.name,
        baseSalary: structure.baseSalary,
        maxSalary: structure.maxSalary,
        bonusPercentage: structure.bonusPercentage,
        paymentFrequency: structure.paymentFrequency,
        allowances: structure.allowances.join(", "),
        departmentId: structure.departmentId,
      })
    } else {
      form.reset(emptyValues)
    }
  }, [structure, form])

  async function onSubmit(values: SalaryStructureFormValues) {
    const allowances = values.allowances
      ? values.allowances
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      : []

    const data = {
      ...values,
      allowances,
    }

    if (structure) {
      updateSalaryStructure.mutate(data, {
        onSuccess: () => {
          onOpenChange(false)
        },
      })
    } else {
      createSalaryStructure.mutate(data, {
        onSuccess: () => {
          onOpenChange(false)
        },
      })
    }
  }

  return { form, isLoading, onSubmit }
}

"use client"

import {
  emptyUserFormValues,
  userFormSchema,
  type EditableUser,
  type UserFormDepartment,
  type UserFormValues,
} from "@/components/admin/users/user-form/user-form-schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useCallback, useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { useOrgApi } from "@/hooks/use-org-api"

interface UseUserFormOptions {
  user: EditableUser | null
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

export function useUserForm({ user, onOpenChange, onSuccess }: UseUserFormOptions) {
  const apiPath = useOrgApi()
  const isEditing = !!user
  const [departments, setDepartments] = useState<UserFormDepartment[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const form = useForm<UserFormValues>({
    resolver: zodResolver(userFormSchema),
    defaultValues: emptyUserFormValues,
  })

  useEffect(() => {
    if (user) {
      form.reset({
        name: user.name || "",
        email: user.email,
        password: undefined,
        role: user.role,
        departmentId: user.departmentId || undefined,
      })
    } else {
      form.reset(emptyUserFormValues)
    }
  }, [user, form])

  const fetchDepartments = useCallback(async () => {
    try {
      const response = await fetch(apiPath("/admin/departments"))
      if (!response.ok) {
        throw new Error("Failed to fetch departments")
      }
      const data = await response.json()
      setDepartments(data)
    } catch (error) {
      console.error("Error fetching departments:", error)
    }
  }, [apiPath])

  useEffect(() => {
    fetchDepartments()
  }, [fetchDepartments])

  async function onSubmit(values: UserFormValues) {
    setLoading(true)
    setError(null)

    try {
      const url = isEditing ? apiPath(`/admin/users/${user.id}`) : apiPath("/admin/users")
      const method = isEditing ? "PATCH" : "POST"

      // An empty password on edit means "keep the current one", so drop it.
      const payload = {
        ...values,
        ...(isEditing && !values.password && { password: undefined }),
      }

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "An error occurred")
      }

      onOpenChange(false)
      onSuccess()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save user")
    } finally {
      setLoading(false)
    }
  }

  return { form, departments, loading, error, isEditing, onSubmit }
}

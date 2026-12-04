import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { useOrgApi } from '@/hooks/use-org-api'

// Types
export interface LeavePolicy {
  id: string
  name: string
  daysPerYear: number
  carryOverLimit: number
  minimumTenure: number
  description: string | null
  createdAt: string
  updatedAt: string
}

interface CreateLeavePolicyData {
  name: string
  daysPerYear: number
  carryOverLimit?: number
  minimumTenure?: number
  description?: string
}

// Fetch all leave policies
export function useLeavePolicies() {
  const apiPath = useOrgApi()
  return useQuery({
    queryKey: [apiPath('/admin/leave-policies')],
    queryFn: async () => {
      const response = await fetch(apiPath('/admin/leave-policies'))
      if (!response.ok) {
        throw new Error('Failed to fetch leave policies')
      }
      return response.json() as Promise<LeavePolicy[]>
    }
  })
}

// Fetch a single leave policy by ID
export function useLeavePolicy(id: string) {
  const apiPath = useOrgApi()
  return useQuery({
    queryKey: [apiPath(`/admin/leave-policies/${id}`)],
    queryFn: async () => {
      const response = await fetch(apiPath(`/admin/leave-policies/${id}`))
      if (!response.ok) {
        throw new Error('Failed to fetch leave policy')
      }
      return response.json() as Promise<LeavePolicy>
    },
    enabled: !!id
  })
}

// Create a new leave policy
export function useCreateLeavePolicy() {
  const apiPath = useOrgApi()
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (data: CreateLeavePolicyData) => {
      const response = await fetch(apiPath('/admin/leave-policies'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to create leave policy')
      }
      
      return response.json()
    },
    onSuccess: () => {
      // Invalidate the leave policies query to refetch the data
      queryClient.invalidateQueries({ queryKey: [apiPath('/admin/leave-policies')] })
      toast.success('Leave policy created successfully')
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : 'Failed to create leave policy')
    }
  })
}

// Update a leave policy
export function useUpdateLeavePolicy(id: string) {
  const apiPath = useOrgApi()
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (data: CreateLeavePolicyData) => {
      const response = await fetch(apiPath(`/admin/leave-policies/${id}`), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to update leave policy')
      }
      
      return response.json()
    },
    onSuccess: () => {
      // Invalidate both the collection and the individual item
      queryClient.invalidateQueries({ queryKey: [apiPath('/admin/leave-policies')] })
      queryClient.invalidateQueries({ queryKey: [apiPath(`/admin/leave-policies/${id}`)] })
      toast.success('Leave policy updated successfully')
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : 'Failed to update leave policy')
    }
  })
}

// Delete a leave policy
export function useDeleteLeavePolicy() {
  const apiPath = useOrgApi()
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(apiPath(`/admin/leave-policies/${id}`), {
        method: 'DELETE',
      })
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to delete leave policy')
      }
      
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [apiPath('/admin/leave-policies')] })
      toast.success('Leave policy deleted successfully')
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : 'Failed to delete leave policy')
    }
  })
} 
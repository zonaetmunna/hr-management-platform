import { useQuery } from "@tanstack/react-query"
import { useOrgApi } from "@/hooks/use-org-api"

// Types
export interface Department {
  id: string
  name: string
  description: string | null
  employeeCount: number
}

// Fetch all departments
export function useDepartments() {
  const apiPath = useOrgApi()
  return useQuery({
    queryKey: [apiPath("/admin/departments")],
    queryFn: async () => {
      const response = await fetch(apiPath("/admin/departments"))
      if (!response.ok) {
        throw new Error("Failed to fetch departments")
      }
      return response.json() as Promise<Department[]>
    },
  })
}

import { useParams } from "next/navigation"
import { useCallback } from "react"

// Builds /api/<org>/... URLs for the organization in the current page URL.
// Memoized so it is safe to use in effect and query dependencies.
export function useOrgApi() {
  const { org } = useParams<{ org: string }>()
  return useCallback((path: string) => `/api/${org}${path}`, [org])
}

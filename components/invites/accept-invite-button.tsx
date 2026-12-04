"use client"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"

export function AcceptInviteButton({ token }: { token: string }) {
  const router = useRouter()
  const { update } = useSession()
  const [error, setError] = useState<string | null>(null)
  const [isJoining, setIsJoining] = useState(false)

  async function accept() {
    setIsJoining(true)
    setError(null)

    const response = await fetch(`/api/invites/${token}`, { method: "POST" })
    const data = await response.json()
    if (!response.ok) {
      setError(data.error ?? "Could not accept the invite")
      setIsJoining(false)
      return
    }

    // New membership has to be in the JWT before middleware lets us into the org.
    await update()
    router.push(`/${data.slug}`)
  }

  return (
    <div className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <Button className="w-full" onClick={accept} disabled={isJoining}>
        {isJoining ? "Joining..." : "Accept invite"}
      </Button>
    </div>
  )
}

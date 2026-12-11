"use client"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useOrgApi } from "@/hooks/use-org-api"
import { ROLE_LABELS, ROLES, type Role } from "@/lib/roles"
import { useState, type FormEvent } from "react"

export function InviteForm({ onCreated }: { onCreated: () => void }) {
  const apiPath = useOrgApi()
  const [email, setEmail] = useState("")
  const [role, setRole] = useState<Role>("EMPLOYEE")
  const [link, setLink] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setLink(null)

    const response = await fetch(apiPath("/invites"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, role }),
    })
    const data = await response.json()
    if (!response.ok) {
      setError(data.error ?? "Could not create the invite")
      return
    }

    setLink(`${window.location.origin}${data.path}`)
    setEmail("")
    onCreated()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Invite someone</CardTitle>
        <CardDescription>We don&apos;t send email yet. Copy the link and send it yourself.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
          <Input
            type="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Select value={role} onValueChange={(value) => setRole(value as Role)}>
            <SelectTrigger className="sm:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ROLES.map((r) => (
                <SelectItem key={r} value={r}>
                  {ROLE_LABELS[r]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button type="submit">Create link</Button>
        </form>
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {link && (
          <div className="rounded-md border bg-muted p-3">
            <p className="mb-1 text-sm font-medium">Invite link</p>
            <Input readOnly value={link} onFocus={(e) => e.target.select()} className="font-mono text-xs" />
          </div>
        )}
      </CardContent>
    </Card>
  )
}

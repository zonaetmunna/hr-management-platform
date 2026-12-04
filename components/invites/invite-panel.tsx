"use client"

import { InviteForm } from "@/components/invites/invite-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useOrgApi } from "@/hooks/use-org-api"
import { ROLE_LABELS, type Role } from "@/lib/roles"
import { format } from "date-fns"
import { useCallback, useEffect, useState } from "react"

export interface PendingInvite {
  id: string
  email: string
  role: Role
  path: string
  expiresAt: string
}

export function InvitePanel() {
  const apiPath = useOrgApi()
  const [invites, setInvites] = useState<PendingInvite[]>([])

  const loadInvites = useCallback(async () => {
    const response = await fetch(apiPath("/invites"))
    if (response.ok) setInvites(await response.json())
  }, [apiPath])

  useEffect(() => {
    loadInvites()
  }, [loadInvites])

  return (
    <div className="space-y-6">
      <InviteForm onCreated={loadInvites} />
      <Card>
        <CardHeader>
          <CardTitle>Pending invites</CardTitle>
          <CardDescription>Links stay valid for 7 days or until someone uses them.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Expires</TableHead>
                <TableHead>Link</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invites.map((invite) => (
                <TableRow key={invite.id}>
                  <TableCell>{invite.email}</TableCell>
                  <TableCell>{ROLE_LABELS[invite.role]}</TableCell>
                  <TableCell>{format(new Date(invite.expiresAt), "MMM d, yyyy")}</TableCell>
                  <TableCell className="font-mono text-xs">{invite.path}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

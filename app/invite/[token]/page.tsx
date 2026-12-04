import { AcceptInviteButton } from "@/components/invites/accept-invite-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ROLE_LABELS } from "@/lib/roles"
import { findOpenInvite } from "@/server/invites/invite-service"

export default async function InvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const invite = await findOpenInvite(token)

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 dark:bg-gray-900">
      <Card className="w-full max-w-md">
        {invite ? (
          <>
            <CardHeader>
              <CardTitle>Join {invite.organization.name}</CardTitle>
              <CardDescription>
                You were invited as {ROLE_LABELS[invite.role]} ({invite.email}).
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AcceptInviteButton token={token} />
            </CardContent>
          </>
        ) : (
          <CardHeader>
            <CardTitle>Invite not found</CardTitle>
            <CardDescription>This link is invalid, was already used, or has expired.</CardDescription>
          </CardHeader>
        )}
      </Card>
    </div>
  )
}

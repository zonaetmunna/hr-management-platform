import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { getInitials } from "@/lib/format"
import { onboardingNotes } from "@/components/dashboard/hr/employee-onboarding/mock-data"

export function NotesTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Onboarding Notes</CardTitle>
        <CardDescription>Add notes and comments about the onboarding process</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="notes">Add Note</Label>
            <Textarea id="notes" placeholder="Enter your notes here..." className="min-h-[100px]" />
          </div>

          <div className="space-y-4">
            {onboardingNotes.map((note) => (
              <div key={note.author} className="rounded-md border p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/placeholder.svg" alt={note.author} />
                      <AvatarFallback>{getInitials(note.author)}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">{note.author}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{note.date}</span>
                </div>
                <p className="mt-2 text-sm">{note.text}</p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter className="border-t bg-muted/50 p-4">
        <Button>Add Note</Button>
      </CardFooter>
    </Card>
  )
}

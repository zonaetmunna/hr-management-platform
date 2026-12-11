import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Send } from "lucide-react"

const TEAM_MEMBER_OPTIONS = [
  { value: "john", label: "John Smith - Senior Developer" },
  { value: "emily", label: "Emily Johnson - Frontend Developer" },
  { value: "michael", label: "Michael Davis - Backend Developer" },
  { value: "sarah", label: "Sarah Wilson - UI/UX Designer" },
  { value: "robert", label: "Robert Martinez - Junior Developer" },
]

const FEEDBACK_TYPES = ["Regular Feedback", "Performance Review", "Project Feedback"]

const PROMPTS = [
  { label: "What went well?", placeholder: "Describe what the team member did well..." },
  {
    label: "Areas for improvement",
    placeholder: "Suggest specific areas where the team member could improve...",
  },
  {
    label: "Action items & next steps",
    placeholder: "List specific actions or resources to help them improve...",
  },
]

export function NewFeedbackTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Create New Feedback</CardTitle>
        <CardDescription>Provide feedback to a team member about their work or performance.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Team Member</label>
          <select className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
            <option value="">Select a team member</option>
            {TEAM_MEMBER_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Feedback Type</label>
          <div className="flex space-x-4">
            {FEEDBACK_TYPES.map((type, index) => (
              <label key={type} className="flex items-center space-x-2">
                <input type="radio" name="feedbackType" className="h-4 w-4" defaultChecked={index === 0} />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </div>

        {PROMPTS.map(({ label, placeholder }) => (
          <div key={label} className="space-y-2">
            <label className="text-sm font-medium">{label}</label>
            <Textarea placeholder={placeholder} className="min-h-[100px]" />
          </div>
        ))}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Save as Draft</Button>
        <Button>
          <Send className="mr-2 h-4 w-4" />
          Send Feedback
        </Button>
      </CardFooter>
    </Card>
  )
}

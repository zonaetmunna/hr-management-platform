import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

const LABEL_CLASS =
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"

const SELECT_FIELDS = [
  {
    label: "Department",
    placeholder: "Select department",
    options: [
      { value: "it", label: "IT Support" },
      { value: "hr", label: "HR Department" },
      { value: "facilities", label: "Facilities" },
      { value: "finance", label: "Finance" },
    ],
  },
  {
    label: "Priority",
    placeholder: "Select priority",
    options: [
      { value: "low", label: "Low" },
      { value: "normal", label: "Normal" },
      { value: "high", label: "High" },
      { value: "urgent", label: "Urgent" },
    ],
  },
]

export function CreateTicketTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Create New Support Ticket</CardTitle>
        <CardDescription>
          Please provide details about your issue so we can help you effectively.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className={LABEL_CLASS}>Title</label>
          <Input placeholder="Brief description of your issue" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {SELECT_FIELDS.map(({ label, placeholder, options }) => (
            <div key={label} className="space-y-2">
              <label className={LABEL_CLASS}>{label}</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {options.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <label className={LABEL_CLASS}>Description</label>
          <Textarea
            placeholder="Provide details about your issue including what you were doing, when it started, and any error messages"
            rows={5}
          />
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="ghost">Cancel</Button>
        <Button>Submit Ticket</Button>
      </CardFooter>
    </Card>
  )
}

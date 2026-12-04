import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Save } from "lucide-react"
import type { ReactNode } from "react"

interface SettingsCardProps {
  title: string
  description: string
  footer: ReactNode
  children: ReactNode
}

export function SettingsCard({ title, description, footer, children }: SettingsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">{children}</CardContent>
      <CardFooter>{footer}</CardFooter>
    </Card>
  )
}

export function SaveButton({ label = "Save Changes" }: { label?: string }) {
  return (
    <Button>
      <Save className="mr-2 h-4 w-4" />
      {label}
    </Button>
  )
}

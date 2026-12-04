import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

const POPULAR_ARTICLES = [
  "How to reset your password",
  "Requesting time off in the HR system",
  "Setting up VPN for remote work",
  "Submitting expense reports",
  "Accessing healthcare benefits",
]

export function KnowledgeBaseTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Knowledge Base</CardTitle>
        <CardDescription>Find answers to common questions and issues.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input type="search" placeholder="Search knowledge base..." className="w-full pl-8" />
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-medium">Popular Articles</h3>
          <ul className="space-y-1">
            {POPULAR_ARTICLES.map((article) => (
              <li key={article} className="rounded-md border p-3 hover:bg-muted">
                <a href="#" className="block">
                  {article}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}

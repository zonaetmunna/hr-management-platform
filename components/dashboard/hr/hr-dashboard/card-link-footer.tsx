import { Button } from "@/components/ui/button"
import { CardFooter } from "@/components/ui/card"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

export function CardLinkFooter({ href, label }: { href: string; label: string }) {
  return (
    <CardFooter>
      <Button variant="ghost" size="sm" asChild>
        <Link href={href} className="gap-1">
          {label} <ChevronRight className="h-4 w-4" />
        </Link>
      </Button>
    </CardFooter>
  )
}

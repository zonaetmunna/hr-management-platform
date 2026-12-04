import Link from "next/link"
import type { SidebarNavItem } from "@/components/dashboard/dashboard-sidebar/sidebar-nav"

interface SidebarNavLinkProps {
  item: SidebarNavItem
  href: string
  active: boolean
}

export function SidebarNavLink({ item, href, active }: SidebarNavLinkProps) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
        active
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      }`}
    >
      <item.icon className="h-4 w-4" />
      <span>{item.title}</span>
    </Link>
  )
}

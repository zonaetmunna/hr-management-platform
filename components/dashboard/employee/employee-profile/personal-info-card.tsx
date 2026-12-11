import { format } from "date-fns"
import { Briefcase, Calendar, Mail, MapPin, Phone } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

import { IconBubble } from "@/components/dashboard/employee/employee-profile/icon-bubble"
import type { ProfileData } from "@/components/dashboard/employee/employee-profile/types"

export function PersonalInfoCard({ profile }: { profile: ProfileData }) {
  const rows = [
    { key: "email", icon: Mail, text: profile.email },
    { key: "phone", icon: Phone, text: profile.phone || "Not specified" },
    { key: "address", icon: MapPin, text: profile.address || "Not specified" },
    { key: "department", icon: Briefcase, text: profile.department || "Not assigned" },
    {
      key: "joinDate",
      icon: Calendar,
      text: `Joined ${profile.joinDate ? format(new Date(profile.joinDate), "MMMM yyyy") : "N/A"}`,
    },
  ]

  return (
    <Card className="md:col-span-2 dark:border-border/30 dark:shadow-md dark:shadow-sidebar-primary/5">
      <CardHeader className="dark:bg-card/80">
        <CardTitle>Personal Information</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center text-center dark:bg-card/60">
        <Avatar className="h-24 w-24 mb-4 border-2 border-primary/10 dark:border-sidebar-primary/30">
          <AvatarImage src={profile.avatar} alt={profile.name} />
          <AvatarFallback className="text-lg bg-primary/5 dark:bg-sidebar-primary/20">
            {profile.initials}
          </AvatarFallback>
        </Avatar>
        <h3 className="text-xl font-bold">{profile.name}</h3>
        <p className="text-sm text-muted-foreground mb-4">{profile.position}</p>

        <div className="w-full space-y-3 text-left">
          {rows.map(({ key, icon, text }) => (
            <div key={key} className="flex items-center gap-2">
              <IconBubble icon={icon} className="bg-primary/5 dark:bg-sidebar-primary/20" />
              <span className="text-sm">{text}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

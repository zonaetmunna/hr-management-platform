import { Briefcase, FileText, GraduationCap } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { IconBubble } from "@/components/dashboard/employee/employee-profile/icon-bubble"
import {
  ProfileHistoryItem,
  ProfileSectionCard,
} from "@/components/dashboard/employee/employee-profile/profile-section-card"
import type { ProfileData } from "@/components/dashboard/employee/employee-profile/types"

const TAB_TRIGGER_CLASS = "dark:data-[state=active]:bg-sidebar-primary dark:data-[state=active]:text-white"
const OUTLINE_BUTTON_CLASS =
  "dark:border-sidebar-primary/30 dark:text-sidebar-primary-foreground dark:hover:bg-sidebar-primary/10"

export function ProfileTabs({ profile }: { profile: ProfileData }) {
  return (
    <Tabs defaultValue="education" className="w-full">
      <TabsList className="grid w-full grid-cols-4 dark:bg-muted/50">
        <TabsTrigger value="education" className={TAB_TRIGGER_CLASS}>
          Education
        </TabsTrigger>
        <TabsTrigger value="experience" className={TAB_TRIGGER_CLASS}>
          Experience
        </TabsTrigger>
        <TabsTrigger value="skills" className={TAB_TRIGGER_CLASS}>
          Skills
        </TabsTrigger>
        <TabsTrigger value="documents" className={TAB_TRIGGER_CLASS}>
          Documents
        </TabsTrigger>
      </TabsList>
      <TabsContent value="education" className="space-y-4 mt-4">
        <ProfileSectionCard title="Education" description="Your academic background">
          <div className="space-y-6">
            {profile.education.map((edu, index) => (
              <ProfileHistoryItem
                key={index}
                title={edu.degree}
                icon={GraduationCap}
                subtitle={edu.institution}
                detail={edu.year}
              />
            ))}
          </div>
        </ProfileSectionCard>
      </TabsContent>
      <TabsContent value="experience" className="space-y-4 mt-4">
        <ProfileSectionCard title="Work Experience" description="Your professional background">
          <div className="space-y-6">
            {profile.experience.map((exp, index) => (
              <ProfileHistoryItem
                key={index}
                title={exp.position}
                icon={Briefcase}
                subtitle={exp.company}
                detail={exp.duration}
              />
            ))}
          </div>
        </ProfileSectionCard>
      </TabsContent>
      <TabsContent value="skills" className="space-y-4 mt-4">
        <ProfileSectionCard title="Skills" description="Your technical and professional skills">
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill, index) => (
              <div
                key={index}
                className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary dark:bg-sidebar-primary/20 dark:text-sidebar-primary-foreground"
              >
                {skill}
              </div>
            ))}
          </div>
        </ProfileSectionCard>
      </TabsContent>
      <TabsContent value="documents" className="space-y-4 mt-4">
        <ProfileSectionCard title="Documents" description="Your important documents">
          <div className="space-y-4">
            {profile.documents.map((doc, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg bg-primary/5 dark:bg-sidebar-primary/10"
              >
                <div className="flex items-center gap-2">
                  <IconBubble icon={FileText} className="bg-primary/10 dark:bg-sidebar-primary/20" />
                  <div>
                    <div className="text-sm font-medium">{doc.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {doc.type} • {doc.size}
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm" className={OUTLINE_BUTTON_CLASS}>
                  View
                </Button>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Button variant="outline" className={`w-full ${OUTLINE_BUTTON_CLASS}`}>
              Upload New Document
            </Button>
          </div>
        </ProfileSectionCard>
      </TabsContent>
    </Tabs>
  )
}

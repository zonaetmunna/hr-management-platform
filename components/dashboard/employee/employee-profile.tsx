"use client"

import { Button } from "@/components/ui/button"
import { useEmployeeProfile } from "@/hooks/use-employee-profile"

import { EditProfileDialog } from "@/components/dashboard/employee/employee-profile/edit-profile-dialog"
import { PersonalInfoCard } from "@/components/dashboard/employee/employee-profile/personal-info-card"
import { ProfileTabs } from "@/components/dashboard/employee/employee-profile/profile-tabs"

export function EmployeeProfile() {
  const {
    isEditProfileOpen,
    setIsEditProfileOpen,
    profileData,
    isLoading,
    error,
    formData,
    fetchProfileData,
    handleProfileUpdate,
    handleInputChange,
  } = useEmployeeProfile()

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h3 className="text-xl font-medium">Error loading profile</h3>
          <p className="text-muted-foreground mt-2">{error}</p>
          <Button onClick={fetchProfileData} className="mt-4">
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  if (!profileData) {
    return <div className="flex items-center justify-center h-screen">No profile data available</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">My Profile</h2>
          <p className="text-muted-foreground">View and manage your personal information.</p>
        </div>
        <EditProfileDialog
          open={isEditProfileOpen}
          onOpenChange={setIsEditProfileOpen}
          formData={formData}
          onInputChange={handleInputChange}
          onSave={handleProfileUpdate}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        <PersonalInfoCard profile={profileData} />

        <div className="md:col-span-5 space-y-6">
          <ProfileTabs profile={profileData} />
        </div>
      </div>
    </div>
  )
}

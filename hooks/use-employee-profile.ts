"use client"

import { useEffect, useState, type ChangeEvent } from "react"
import { toast } from "sonner"

import type { ProfileData, ProfileFormData } from "@/components/dashboard/employee/employee-profile/types"
import { useOrgApi } from "@/hooks/use-org-api"

export function useEmployeeProfile() {
  const apiPath = useOrgApi()
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false)
  const [profileData, setProfileData] = useState<ProfileData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState<ProfileFormData>({
    name: "",
    email: "",
    phone: "",
    address: "",
    bio: "",
  })

  useEffect(() => {
    fetchProfileData()
  }, [])

  async function fetchProfileData() {
    try {
      setIsLoading(true)
      const response = await fetch(apiPath("/employee/profile"))

      if (!response.ok) {
        throw new Error("Failed to fetch profile data")
      }

      const data = await response.json()
      setProfileData(data)

      setFormData({
        name: data.name || "",
        email: data.email || "",
        phone: data.phone || "",
        address: data.address || "",
        bio: data.bio || "",
      })

      setIsLoading(false)
    } catch (error) {
      setError(error instanceof Error ? error.message : "An error occurred")
      toast.error("Failed to load profile data")
      setIsLoading(false)
    }
  }

  async function handleProfileUpdate() {
    try {
      const response = await fetch(apiPath("/employee/profile"), {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Failed to update profile")
      }

      const updatedProfile = await response.json()

      setProfileData({
        ...profileData!,
        ...updatedProfile,
      })

      setIsEditProfileOpen(false)
      toast.success("Profile updated successfully")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update profile")
    }
  }

  function handleInputChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { id, value } = e.target
    setFormData(prev => ({
      ...prev,
      [id]: value,
    }))
  }

  return {
    isEditProfileOpen,
    setIsEditProfileOpen,
    profileData,
    isLoading,
    error,
    formData,
    fetchProfileData,
    handleProfileUpdate,
    handleInputChange,
  }
}

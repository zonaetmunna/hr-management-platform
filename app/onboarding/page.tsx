import { CreateOrganizationForm } from "@/components/onboarding/create-organization-form"

export default function OnboardingPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 dark:bg-gray-900">
      <CreateOrganizationForm />
    </div>
  )
}

import { LoginPage } from "@/components/auth/login-page"
import { Suspense } from "react"

export default function Login() {
  // LoginPage reads ?callbackUrl, which needs a Suspense boundary.
  return (
    <Suspense>
      <LoginPage />
    </Suspense>
  )
}

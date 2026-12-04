"use client"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { ShieldCheck } from "lucide-react"
import { signIn } from "next-auth/react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"
import * as z from "zod"

// Created by prisma/seed.ts in the "acme" organization.
const SAMPLE_CREDENTIALS = [
  { email: "owner@acme.test", password: "password123", role: "Owner" },
  { email: "hr@acme.test", password: "password123", role: "HR Admin" },
  { email: "manager@acme.test", password: "password123", role: "Manager" },
  { email: "employee@acme.test", password: "password123", role: "Employee" },
]

const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
  password: z.string().min(3, { message: "Password must be at least 3 characters" }),
})

export function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [showCredentials, setShowCredentials] = useState(false)
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setError(null)
    setIsLoading(true)

    try {
      // Use NextAuth signIn method
      const result = await signIn("credentials", {
        redirect: false,
        email: values.email,
        password: values.password,
      })

      if (!result?.ok) {
        throw new Error(result?.error || "Failed to authenticate")
      }

      // "/" lets middleware send the user to their org, or to onboarding if they have none.
      router.push(searchParams.get("callbackUrl") ?? "/")
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 dark:bg-gray-900">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-center mb-4">
            <ShieldCheck className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold text-center">HR Management System</CardTitle>
          <CardDescription className="text-center">Enter your credentials to sign in</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="your.email@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </Form>

          <div className="mt-6">
            <Button variant="outline" className="w-full" onClick={() => setShowCredentials(!showCredentials)}>
              {showCredentials ? "Hide Sample Credentials" : "Show Sample Credentials"}
            </Button>

            {showCredentials && (
              <div className="mt-4 p-4 border rounded-md text-sm">
                <h3 className="font-medium mb-2">Sample Credentials:</h3>
                <p className="text-xs text-muted-foreground mb-2">
                  These users should exist in your database from the seed script.
                </p>
                <ul className="space-y-2">
                  {SAMPLE_CREDENTIALS.map((cred, index) => (
                    <li key={index} className="border-b pb-2 last:border-0 last:pb-0">
                      <p>
                        <strong>Role:</strong> {cred.role}
                      </p>
                      <p>
                        <strong>Email:</strong> {cred.email}
                      </p>
                      <p>
                        <strong>Password:</strong> {cred.password}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-center gap-2">
          <p className="text-sm text-muted-foreground">
            New here?{" "}
            <Link href={`/signup?${searchParams.toString()}`} className="underline">
              Create an account
            </Link>
          </p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} HR Management System. All rights reserved.
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}

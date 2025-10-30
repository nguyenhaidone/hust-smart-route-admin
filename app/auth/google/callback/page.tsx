"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth, type GoogleUser } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

export default function GoogleCallbackPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { loginWithGoogle } = useAuth()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Get authorization code from URL
        const code = searchParams.get("code")
        const state = searchParams.get("state")

        if (!code) {
          throw new Error("No authorization code received from Google")
        }

        // In a real app, you would exchange the code for tokens on your backend
        // For now, we'll simulate the response
        const googleUser: GoogleUser = {
          id: "google-" + Date.now(),
          email: "user@gmail.com",
          name: "Google User",
          picture: "https://lh3.googleusercontent.com/a/default-user",
        }

        await loginWithGoogle(googleUser)
        router.push("/")
      } catch (err) {
        setError(err instanceof Error ? err.message : "Google authentication failed")
      }
    }

    handleCallback()
  }, [searchParams, loginWithGoogle, router])

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-red-600">Lỗi xác thực</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">{error}</p>
            <button onClick={() => router.push("/auth/login")} className="text-primary hover:underline font-medium">
              Quay lại đăng nhập
            </button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl">Đang xác thực</CardTitle>
          <CardDescription>Vui lòng chờ trong khi chúng tôi xác thực tài khoản Google của bạn...</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    </div>
  )
}

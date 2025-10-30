"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth, type GoogleUser } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AlertCircle, Loader2 } from "lucide-react"

export default function GoogleAuthPage() {
  const router = useRouter()
  const { loginWithGoogle, isLoading } = useAuth()
  const [googleUser, setGoogleUser] = useState<GoogleUser | null>(null)
  const [error, setError] = useState("")
  const [step, setStep] = useState<"select" | "confirm">("select")

  // Simulate Google OAuth callback
  const handleGoogleSignIn = () => {
    // In a real app, this would redirect to Google OAuth
    // For now, we'll simulate the response
    const mockGoogleUser: GoogleUser = {
      id: "google-" + Date.now(),
      email: "user@gmail.com",
      name: "Google User",
      picture: "https://lh3.googleusercontent.com/a/default-user",
    }
    setGoogleUser(mockGoogleUser)
    setStep("confirm")
  }

  const handleConfirm = async () => {
    if (!googleUser) return

    try {
      await loginWithGoogle(googleUser)
      router.push("/")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Đăng nhập Google thất bại")
    }
  }

  if (step === "select") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-2">
            <CardTitle className="text-2xl">Đăng nhập với Google</CardTitle>
            <CardDescription>Kết nối tài khoản Google của bạn</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Nhấp vào nút bên dưới để kết nối với tài khoản Google của bạn. Thông tin sẽ được sử dụng để tạo hoặc cập
              nhật tài khoản của bạn.
            </p>

            <Button onClick={handleGoogleSignIn} disabled={isLoading} className="w-full" size="lg">
              <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Kết nối với Google
            </Button>

            <div className="text-center">
              <Button variant="link" onClick={() => router.push("/auth/login")}>
                Quay lại đăng nhập
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl">Xác nhận thông tin</CardTitle>
          <CardDescription>Kiểm tra thông tin từ Google của bạn</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          {googleUser && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                {googleUser.picture && (
                  <img
                    src={googleUser.picture || "/placeholder.svg"}
                    alt={googleUser.name}
                    className="w-12 h-12 rounded-full"
                  />
                )}
                <div>
                  <p className="font-medium text-foreground">{googleUser.name}</p>
                  <p className="text-sm text-muted-foreground">{googleUser.email}</p>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Tên hiển thị</label>
                <Input type="text" value={googleUser.name} disabled className="w-full" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email</label>
                <Input type="email" value={googleUser.email} disabled className="w-full" />
              </div>

              <Button onClick={handleConfirm} disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Đang xác nhận...
                  </>
                ) : (
                  "Xác nhận và tiếp tục"
                )}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

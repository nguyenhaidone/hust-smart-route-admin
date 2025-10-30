"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth, type User } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, Loader2 } from "lucide-react"

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRole?: User["role"] | User["role"][]
  fallback?: React.ReactNode
}

export function ProtectedRoute({ children, requiredRole, fallback }: ProtectedRouteProps) {
  const router = useRouter()
  const { user, isLoading, isAuthenticated } = useAuth()
  const [isAuthorized, setIsAuthorized] = useState(false)

  useEffect(() => {
    if (isLoading) return

    if (!isAuthenticated) {
      router.push("/auth/login")
      return
    }

    // Check role-based access
    if (requiredRole) {
      const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole]
      if (!user || !roles.includes(user.role)) {
        setIsAuthorized(false)
        return
      }
    }

    setIsAuthorized(true)
  }, [isLoading, isAuthenticated, user, requiredRole, router])

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Đang tải...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      fallback || (
        <div className="flex h-screen items-center justify-center bg-background">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-red-600">Truy cập bị từ chối</CardTitle>
              <CardDescription>Bạn cần đăng nhập để tiếp tục</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => router.push("/auth/login")} className="w-full">
                Đi đến trang đăng nhập
              </Button>
            </CardContent>
          </Card>
        </div>
      )
    )
  }

  if (requiredRole && !isAuthorized) {
    return (
      fallback || (
        <div className="flex h-screen items-center justify-center bg-background">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-600">
                <AlertCircle size={20} />
                Quyền truy cập bị từ chối
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Bạn không có quyền truy cập trang này. Chỉ những người dùng có vai trò{" "}
                {Array.isArray(requiredRole) ? requiredRole.join(", ") : requiredRole} mới có thể truy cập.
              </p>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => router.push("/")} className="flex-1">
                  Quay lại trang chủ
                </Button>
                <Button onClick={() => router.push("/auth/login")} className="flex-1">
                  Đăng nhập lại
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )
    )
  }

  return <>{children}</>
}

"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface User {
  id: string
  email: string
  name: string
  role: "ADMIN" | "DRIVER" | "USER"
  avatar?: string
  phone?: string
  licensePlate?: string
  vehicleType?: string
  status?: string
  createdAt?: string
}

export interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, name: string) => Promise<void>
  loginWithGoogle: (googleUser: GoogleUser) => Promise<void>
  logout: () => void
}

export interface GoogleUser {
  id: string
  email: string
  name: string
  picture?: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem("auth_user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error("Failed to parse stored user:", error)
        localStorage.removeItem("auth_user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      if (!email || !password) {
        throw new Error("Email va mat khau khong duoc de trong")
      }

      const response = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: email,
          password,
        }),
      })

      if (!response.ok) {
        let message = "Dang nhap that bai"
        try {
          const errorData = await response.json()
          if (typeof errorData?.message === "string" && errorData.message.trim().length > 0) {
            message = errorData.message
          }
        } catch {
          // ignore JSON parse error and keep default message
        }
        throw new Error(message)
      }

      const data = await response.json()
      if (!data?.accessToken) {
        throw new Error("Phan hoi khong hop le tu may chu")
      }

      const apiUser = data.user ?? {}
      const loggedInUser: User = {
        id: apiUser.id ? String(apiUser.id) : `user-${Date.now()}`,
        email: apiUser.username ?? email,
        name: apiUser.name ?? apiUser.username ?? email,
        role: (apiUser.role as User["role"]) ?? "USER",
        phone: apiUser.phone,
        licensePlate: apiUser.licensePlate,
        vehicleType: apiUser.vehicleType,
        status: apiUser.status,
        createdAt: apiUser.createdAt,
      }

      localStorage.setItem("auth_token", data.accessToken)
      if (data.tokenType) {
        localStorage.setItem("auth_token_type", data.tokenType)
      }
      setUser(loggedInUser)
      localStorage.setItem("auth_user", JSON.stringify(loggedInUser))
    } finally {
      setIsLoading(false)
    }
  }

  const signup = async (email: string, password: string, name: string) => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (!email || !password || !name) {
        throw new Error("Vui long dien day du thong tin")
      }

      if (password.length < 6) {
        throw new Error("Mat khau phai co it nhat 6 ky tu")
      }

      if (!email.includes("@")) {
        throw new Error("Email khong hop le")
      }

      const newUser: User = {
        id: `user-${Date.now()}`,
        email,
        name,
        role: "USER",
        createdAt: new Date().toISOString(),
      }

      setUser(newUser)
      localStorage.setItem("auth_user", JSON.stringify(newUser))
    } finally {
      setIsLoading(false)
    }
  }

  const loginWithGoogle = async (googleUser: GoogleUser) => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const userFromGoogle: User = {
        id: `google-${googleUser.id}`,
        email: googleUser.email,
        name: googleUser.name,
        role: "USER",
        avatar: googleUser.picture,
        createdAt: new Date().toISOString(),
      }

      setUser(userFromGoogle)
      localStorage.setItem("auth_user", JSON.stringify(userFromGoogle))
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("auth_user")
    localStorage.removeItem("auth_token")
    localStorage.removeItem("auth_token_type")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        signup,
        loginWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

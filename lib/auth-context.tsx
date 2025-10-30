"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface User {
  id: string
  email: string
  name: string
  role: "ADMIN" | "DRIVER" | "USER"
  avatar?: string
  phone?: string
  createdAt: string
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

  // Initialize auth state from localStorage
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
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Mock validation
      if (!email || !password) {
        throw new Error("Email và mật khẩu không được để trống")
      }

      // Mock admin user for testing
      if (email === "admin@example.com" && password === "admin123") {
        const adminUser: User = {
          id: "admin-001",
          email: "admin@example.com",
          name: "Admin User",
          role: "ADMIN",
          phone: "+84912345678",
          createdAt: new Date().toISOString(),
        }
        setUser(adminUser)
        localStorage.setItem("auth_user", JSON.stringify(adminUser))
        return
      }

      // Mock regular user
      if (email && password.length >= 6) {
        const newUser: User = {
          id: `user-${Date.now()}`,
          email,
          name: email.split("@")[0],
          role: "USER",
          createdAt: new Date().toISOString(),
        }
        setUser(newUser)
        localStorage.setItem("auth_user", JSON.stringify(newUser))
        return
      }

      throw new Error("Email hoặc mật khẩu không chính xác")
    } finally {
      setIsLoading(false)
    }
  }

  const signup = async (email: string, password: string, name: string) => {
    setIsLoading(true)
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Mock validation
      if (!email || !password || !name) {
        throw new Error("Vui lòng điền đầy đủ thông tin")
      }

      if (password.length < 6) {
        throw new Error("Mật khẩu phải có ít nhất 6 ký tự")
      }

      if (!email.includes("@")) {
        throw new Error("Email không hợp lệ")
      }

      // Create new user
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
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Create user from Google data
      const user: User = {
        id: `google-${googleUser.id}`,
        email: googleUser.email,
        name: googleUser.name,
        role: "USER",
        avatar: googleUser.picture,
        createdAt: new Date().toISOString(),
      }

      setUser(user)
      localStorage.setItem("auth_user", JSON.stringify(user))
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("auth_user")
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

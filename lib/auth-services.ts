// Mock Authentication Services
// Replace these with real API calls when backend is ready

import type { User, GoogleUser } from "./auth-context"

export interface LoginRequest {
  email: string
  password: string
}

export interface SignupRequest {
  email: string
  password: string
  name: string
}

export interface AuthResponse {
  user: User
  token: string
  refreshToken: string
}

// Mock login API
export async function mockLoginAPI(credentials: LoginRequest): Promise<AuthResponse> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Mock admin credentials
  if (credentials.email === "admin@example.com" && credentials.password === "admin123") {
    const user: User = {
      id: "admin-001",
      email: "admin@example.com",
      name: "Admin User",
      role: "ADMIN",
      phone: "+84912345678",
      createdAt: new Date().toISOString(),
    }
    return {
      user,
      token: "mock_jwt_token_admin_" + Date.now(),
      refreshToken: "mock_refresh_token_admin_" + Date.now(),
    }
  }

  // Mock regular user
  if (credentials.email && credentials.password.length >= 6) {
    const user: User = {
      id: `user-${Date.now()}`,
      email: credentials.email,
      name: credentials.email.split("@")[0],
      role: "USER",
      createdAt: new Date().toISOString(),
    }
    return {
      user,
      token: "mock_jwt_token_" + Date.now(),
      refreshToken: "mock_refresh_token_" + Date.now(),
    }
  }

  throw new Error("Email hoặc mật khẩu không chính xác")
}

// Mock signup API
export async function mockSignupAPI(data: SignupRequest): Promise<AuthResponse> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  if (!data.email || !data.password || !data.name) {
    throw new Error("Vui lòng điền đầy đủ thông tin")
  }

  if (data.password.length < 6) {
    throw new Error("Mật khẩu phải có ít nhất 6 ký tự")
  }

  const user: User = {
    id: `user-${Date.now()}`,
    email: data.email,
    name: data.name,
    role: "USER",
    createdAt: new Date().toISOString(),
  }

  return {
    user,
    token: "mock_jwt_token_" + Date.now(),
    refreshToken: "mock_refresh_token_" + Date.now(),
  }
}

// Mock Google login API
export async function mockGoogleLoginAPI(googleUser: GoogleUser): Promise<AuthResponse> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const user: User = {
    id: `google-${googleUser.id}`,
    email: googleUser.email,
    name: googleUser.name,
    role: "USER",
    avatar: googleUser.picture,
    createdAt: new Date().toISOString(),
  }

  return {
    user,
    token: "mock_jwt_token_google_" + Date.now(),
    refreshToken: "mock_refresh_token_google_" + Date.now(),
  }
}

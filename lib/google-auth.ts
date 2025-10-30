// Google OAuth Configuration
// This file handles Google OAuth integration

export const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "YOUR_GOOGLE_CLIENT_ID"
export const GOOGLE_REDIRECT_URI = typeof window !== "undefined" ? `${window.location.origin}/auth/google/callback` : ""

// Initialize Google OAuth
export function initializeGoogleAuth() {
  if (typeof window === "undefined") return

  // Load Google Sign-In script
  const script = document.createElement("script")
  script.src = "https://accounts.google.com/gsi/client"
  script.async = true
  script.defer = true
  document.head.appendChild(script)
}

// Handle Google Sign-In response
export interface GoogleAuthResponse {
  credential: string // JWT token from Google
}

// Decode JWT token (basic implementation)
export function decodeGoogleToken(token: string) {
  try {
    const base64Url = token.split(".")[1]
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/")
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join(""),
    )
    return JSON.parse(jsonPayload)
  } catch (error) {
    console.error("Failed to decode Google token:", error)
    return null
  }
}

// Get Google OAuth URL for authorization
export function getGoogleAuthUrl() {
  const params = new URLSearchParams({
    client_id: GOOGLE_CLIENT_ID,
    redirect_uri: GOOGLE_REDIRECT_URI,
    response_type: "code",
    scope: "openid email profile",
    access_type: "offline",
  })
  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`
}

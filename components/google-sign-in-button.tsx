"use client"

import { useEffect, useRef } from "react"
import { useAuth, type GoogleUser } from "@/lib/auth-context"

interface GoogleSignInButtonProps {
  onSuccess?: (user: GoogleUser) => void
  onError?: (error: Error) => void
  text?: "signin_with" | "signup_with" | "signin"
}

export function GoogleSignInButton({ onSuccess, onError, text = "signin_with" }: GoogleSignInButtonProps) {
  const { loginWithGoogle } = useAuth()
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Load Google Sign-In script
    const script = document.createElement("script")
    script.src = "https://accounts.google.com/gsi/client"
    script.async = true
    script.defer = true

    script.onload = () => {
      if (window.google && containerRef.current) {
        window.google.accounts.id.initialize({
          client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "",
          callback: handleCredentialResponse,
        })

        window.google.accounts.id.renderButton(containerRef.current, {
          theme: "outline",
          size: "large",
          text: text,
        })
      }
    }

    document.head.appendChild(script)

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script)
      }
    }
  }, [])

  const handleCredentialResponse = async (response: { credential: string }) => {
    try {
      // Decode JWT token from Google
      const decoded = decodeJWT(response.credential)

      const googleUser: GoogleUser = {
        id: decoded.sub,
        email: decoded.email,
        name: decoded.name,
        picture: decoded.picture,
      }

      await loginWithGoogle(googleUser)
      onSuccess?.(googleUser)
    } catch (error) {
      const err = error instanceof Error ? error : new Error("Google sign-in failed")
      onError?.(err)
    }
  }

  return <div ref={containerRef} />
}

// Helper function to decode JWT
function decodeJWT(token: string) {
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
    throw new Error("Failed to decode JWT token")
  }
}

// Extend window to include Google API
declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: { client_id: string; callback: (response: { credential: string }) => void }) => void
          renderButton: (element: HTMLElement, options: { theme: string; size: string; text: string }) => void
          prompt: () => void
        }
      }
    }
  }
}

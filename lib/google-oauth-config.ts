// Google OAuth Configuration
// This file contains the configuration for Google OAuth integration

export const GOOGLE_OAUTH_CONFIG = {
  // Get these from Google Cloud Console
  // https://console.cloud.google.com/
  clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "",
  clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
  redirectUri:
    process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI ||
    `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/auth/google/callback`,
  scope: ["openid", "email", "profile"],
  discoveryDocs: ["https://www.googleapis.com/discovery/v1/apis/drive/v3/rest"],
}

// Helper function to get Google OAuth URL
export function getGoogleOAuthUrl() {
  const params = new URLSearchParams({
    client_id: GOOGLE_OAUTH_CONFIG.clientId,
    redirect_uri: GOOGLE_OAUTH_CONFIG.redirectUri,
    response_type: "code",
    scope: GOOGLE_OAUTH_CONFIG.scope.join(" "),
    access_type: "offline",
    prompt: "consent",
  })

  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`
}

// Helper function to exchange authorization code for tokens
export async function exchangeCodeForTokens(code: string) {
  try {
    const response = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        code,
        client_id: GOOGLE_OAUTH_CONFIG.clientId,
        client_secret: GOOGLE_OAUTH_CONFIG.clientSecret,
        redirect_uri: GOOGLE_OAUTH_CONFIG.redirectUri,
        grant_type: "authorization_code",
      }).toString(),
    })

    if (!response.ok) {
      throw new Error("Failed to exchange code for tokens")
    }

    return await response.json()
  } catch (error) {
    console.error("Error exchanging code for tokens:", error)
    throw error
  }
}

// Helper function to get user info from Google
export async function getGoogleUserInfo(accessToken: string) {
  try {
    const response = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    })

    if (!response.ok) {
      throw new Error("Failed to get user info from Google")
    }

    return await response.json()
  } catch (error) {
    console.error("Error getting user info from Google:", error)
    throw error
  }
}

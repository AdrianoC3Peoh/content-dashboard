import { NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function GET(request: NextRequest) {
  const appId     = process.env.INSTAGRAM_APP_ID!
  const appSecret = process.env.INSTAGRAM_APP_SECRET!
  const appUrl    = process.env.NEXT_PUBLIC_APP_URL!

  const { searchParams } = new URL(request.url)
  const code  = searchParams.get("code")
  const error = searchParams.get("error")

  // User denied permission
  if (error || !code) {
    return NextResponse.redirect(`${appUrl}/configuracoes?error=access_denied`)
  }

  const redirectUri = `${appUrl}/api/auth/instagram/callback`

  try {
    // Step 1: Exchange code for short-lived user access token
    const tokenRes = await fetch("https://graph.facebook.com/v19.0/oauth/access_token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id:     appId,
        client_secret: appSecret,
        redirect_uri:  redirectUri,
        code,
      }),
    })
    const tokenData = await tokenRes.json()
    if (!tokenData.access_token) {
      throw new Error(tokenData.error?.message ?? "Token exchange failed")
    }
    const shortLivedToken: string = tokenData.access_token

    // Step 2: Exchange for long-lived token (valid 60 days)
    const longRes = await fetch(
      `https://graph.facebook.com/v19.0/oauth/access_token?grant_type=fb_exchange_token&client_id=${appId}&client_secret=${appSecret}&fb_exchange_token=${shortLivedToken}`
    )
    const longData = await longRes.json()
    const longLivedToken: string = longData.access_token ?? shortLivedToken

    // Step 3: Get Facebook Pages the user manages
    const pagesRes = await fetch(
      `https://graph.facebook.com/v19.0/me/accounts?access_token=${longLivedToken}`
    )
    const pagesData = await pagesRes.json()
    const pages: Array<{ id: string; access_token: string; name: string }> = pagesData.data ?? []

    // Step 4: Find first page with an Instagram Business Account
    let igUserId   = ""
    let igUsername = ""
    let pageToken  = longLivedToken

    for (const page of pages) {
      const igRes = await fetch(
        `https://graph.facebook.com/v19.0/${page.id}?fields=instagram_business_account&access_token=${page.access_token}`
      )
      const igData = await igRes.json()
      if (igData.instagram_business_account?.id) {
        igUserId  = igData.instagram_business_account.id
        pageToken = page.access_token

        // Get username
        const profileRes = await fetch(
          `https://graph.facebook.com/v19.0/${igUserId}?fields=username&access_token=${pageToken}`
        )
        const profile = await profileRes.json()
        igUsername = profile.username ?? ""
        break
      }
    }

    // Store in httpOnly cookies (7 days)
    const cookieStore = await cookies()
    const maxAge = 60 * 60 * 24 * 7

    cookieStore.set("ig_access_token", pageToken,  { httpOnly: true, secure: true, sameSite: "lax", maxAge, path: "/" })
    cookieStore.set("ig_user_id",      igUserId,   { httpOnly: true, secure: true, sameSite: "lax", maxAge, path: "/" })
    cookieStore.set("ig_username",     igUsername, { httpOnly: false, sameSite: "lax", maxAge, path: "/" })

    return NextResponse.redirect(`${appUrl}/configuracoes?connected=true`)

  } catch (err) {
    console.error("[instagram/callback]", err)
    return NextResponse.redirect(`${appUrl}/configuracoes?error=token_exchange_failed`)
  }
}

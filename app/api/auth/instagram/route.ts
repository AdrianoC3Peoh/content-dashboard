import { NextResponse } from "next/server"

export async function GET() {
  const appId = process.env.INSTAGRAM_APP_ID
  const appUrl = process.env.NEXT_PUBLIC_APP_URL

  if (!appId || !appUrl) {
    return NextResponse.json(
      { error: "INSTAGRAM_APP_ID e NEXT_PUBLIC_APP_URL devem ser configurados no .env.local" },
      { status: 500 }
    )
  }

  const redirectUri = `${appUrl}/api/auth/instagram/callback`
  const scope = [
    "instagram_basic",
    "instagram_manage_insights",
    "pages_read_engagement",
    "pages_show_list",
  ].join(",")

  const oauthUrl = new URL("https://www.facebook.com/v19.0/dialog/oauth")
  oauthUrl.searchParams.set("client_id", appId)
  oauthUrl.searchParams.set("redirect_uri", redirectUri)
  oauthUrl.searchParams.set("scope", scope)
  oauthUrl.searchParams.set("response_type", "code")
  oauthUrl.searchParams.set("state", crypto.randomUUID())

  return NextResponse.redirect(oauthUrl.toString())
}

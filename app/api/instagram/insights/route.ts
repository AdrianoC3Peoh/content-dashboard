import { NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function GET(request: NextRequest) {
  const cookieStore = await cookies()
  const token  = cookieStore.get("ig_access_token")?.value
  const userId = cookieStore.get("ig_user_id")?.value

  if (!token || !userId) {
    return NextResponse.json({ error: "Not connected" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const period = searchParams.get("period") ?? "day"
  const since  = searchParams.get("since")  ?? Math.floor((Date.now() - 30 * 86400000) / 1000).toString()
  const until  = searchParams.get("until")  ?? Math.floor(Date.now() / 1000).toString()

  const metrics = [
    "impressions",
    "reach",
    "profile_views",
    "accounts_engaged",
    "follows_and_unfollows",
  ].join(",")

  const res = await fetch(
    `https://graph.facebook.com/v19.0/${userId}/insights?metric=${metrics}&period=${period}&since=${since}&until=${until}&access_token=${token}`,
    { next: { revalidate: 300 } }
  )
  const data = await res.json()

  if (data.error) {
    return NextResponse.json({ error: data.error.message }, { status: 400 })
  }

  return NextResponse.json(data)
}

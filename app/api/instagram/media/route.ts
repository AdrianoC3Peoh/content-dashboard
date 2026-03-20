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
  const limit = searchParams.get("limit") ?? "20"

  const fields = "id,caption,media_type,media_url,thumbnail_url,timestamp,permalink,like_count,comments_count"
  const res = await fetch(
    `https://graph.facebook.com/v19.0/${userId}/media?fields=${fields}&limit=${limit}&access_token=${token}`,
    { next: { revalidate: 300 } }
  )
  const data = await res.json()

  if (data.error) {
    return NextResponse.json({ error: data.error.message }, { status: 400 })
  }

  return NextResponse.json(data)
}

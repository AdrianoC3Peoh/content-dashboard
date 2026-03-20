import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function GET() {
  const cookieStore = await cookies()
  const token  = cookieStore.get("ig_access_token")?.value
  const userId = cookieStore.get("ig_user_id")?.value

  if (!token || !userId) {
    return NextResponse.json({ error: "Not connected" }, { status: 401 })
  }

  const fields = "id,name,username,biography,followers_count,follows_count,media_count,profile_picture_url,website"
  const res = await fetch(
    `https://graph.facebook.com/v19.0/${userId}?fields=${fields}&access_token=${token}`,
    { next: { revalidate: 300 } } // cache 5 min
  )
  const data = await res.json()

  if (data.error) {
    return NextResponse.json({ error: data.error.message }, { status: 400 })
  }

  return NextResponse.json(data)
}

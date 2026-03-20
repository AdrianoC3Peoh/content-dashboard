import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function GET() {
  const cookieStore = await cookies()
  const token    = cookieStore.get("ig_access_token")?.value
  const userId   = cookieStore.get("ig_user_id")?.value
  const username = cookieStore.get("ig_username")?.value

  if (!token || !userId) {
    return NextResponse.json({ connected: false })
  }

  return NextResponse.json({ connected: true, username, userId })
}

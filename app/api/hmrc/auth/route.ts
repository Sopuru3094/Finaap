import { NextResponse } from "next/server"
import { initiateHMRCAuth } from "@/lib/hmrc-mtd"

/**
 * HMRC OAuth Initiation Endpoint
 * Starts the OAuth flow by redirecting to HMRC Government Gateway
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get("userId")

  if (!userId) {
    return NextResponse.json({ error: "User ID required" }, { status: 400 })
  }

  // Initiate HMRC OAuth flow
  const authUrl = initiateHMRCAuth(userId)

  return NextResponse.redirect(authUrl)
}

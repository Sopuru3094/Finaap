import { NextResponse } from "next/server"
import { exchangeHMRCCode } from "@/lib/hmrc-mtd"

/**
 * HMRC OAuth Callback Handler
 * Receives authorization code and exchanges for access token
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get("code")
  const state = searchParams.get("state")
  const error = searchParams.get("error")

  if (error) {
    console.error("[v0] HMRC authorization error:", error)
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/dashboard/taxes?error=${error}`)
  }

  if (!code || !state) {
    return NextResponse.json({ error: "Missing code or state" }, { status: 400 })
  }

  try {
    // Decode state to get user info
    const { userId } = JSON.parse(Buffer.from(state, "base64").toString())

    // Exchange code for tokens
    const tokens = await exchangeHMRCCode(code)

    console.log("[v0] HMRC tokens obtained for user:", userId)

    // Save tokens to database
    // TODO: Store tokens securely in database
    // await saveHMRCTokens(userId, tokens)

    // Redirect to tax dashboard with success
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/dashboard/taxes?hmrc=connected`)
  } catch (error) {
    console.error("[v0] Error in HMRC callback:", error)
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/dashboard/taxes?error=token_exchange_failed`)
  }
}

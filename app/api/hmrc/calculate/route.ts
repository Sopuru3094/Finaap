import { NextResponse } from "next/server"
import { fetchHMRCTaxCalculation } from "@/lib/hmrc-mtd"

/**
 * Fetch real-time tax calculation from HMRC MTD API
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, taxYear } = body

    // TODO: Retrieve stored HMRC access token and NINO from database
    // const { accessToken, nino } = await getUserHMRCCredentials(userId)

    // Mock credentials for demo
    const accessToken = "mock_access_token"
    const nino = "AA123456B"

    const calculation = await fetchHMRCTaxCalculation(accessToken, nino, taxYear || "2024-25")

    console.log("[v0] HMRC tax calculation retrieved successfully")

    return NextResponse.json({
      success: true,
      calculation,
      source: "hmrc_mtd",
      message: "Real-time tax calculation from HMRC",
    })
  } catch (error) {
    console.error("[v0] Error fetching HMRC calculation:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch HMRC tax calculation",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

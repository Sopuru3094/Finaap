import { NextResponse } from "next/server"
import { submitQuarterlyUpdate } from "@/lib/hmrc-mtd"

/**
 * Submit quarterly tax update to HMRC
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, taxYear, incomes, expenses } = body

    console.log("[v0] Submitting quarterly update to HMRC for user:", userId)

    // TODO: Retrieve stored HMRC access token and NINO from database
    const accessToken = "mock_access_token"
    const nino = "AA123456B"

    const result = await submitQuarterlyUpdate(accessToken, nino, taxYear, {
      incomes,
      expenses,
    })

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: result.error,
        },
        { status: 400 },
      )
    }

    console.log("[v0] Quarterly update submitted successfully:", result.calculationId)

    return NextResponse.json({
      success: true,
      calculationId: result.calculationId,
      message: "Quarterly update submitted to HMRC successfully",
    })
  } catch (error) {
    console.error("[v0] Error submitting quarterly update:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to submit quarterly update",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

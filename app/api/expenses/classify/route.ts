import { NextResponse } from "next/server"
import { classifyExpense } from "@/lib/expense-classifier"

/**
 * Manual Classification Endpoint
 * Allows manual classification of expenses without Zapier
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { amount, description, merchant, date } = body

    if (!amount || amount <= 0) {
      return NextResponse.json({ success: false, error: "Invalid amount" }, { status: 400 })
    }

    console.log("[v0] Manual classification requested for:", body)

    const classification = await classifyExpense({
      amount: Number.parseFloat(amount),
      description,
      merchant,
      date,
    })

    return NextResponse.json({
      success: true,
      classification,
      message: "Expense classified successfully",
    })
  } catch (error) {
    console.error("[v0] Classification error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to classify expense",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

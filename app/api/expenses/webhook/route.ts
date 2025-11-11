import { NextResponse } from "next/server"
import { classifyExpense } from "@/lib/expense-classifier"

/**
 * Zapier Webhook Endpoint
 * This endpoint receives new expense data from Zapier and triggers OpenAI classification
 */
export async function POST(request: Request) {
  try {
    // Verify webhook authentication (optional but recommended)
    const authHeader = request.headers.get("authorization")
    const expectedToken = process.env.ZAPIER_WEBHOOK_SECRET

    if (expectedToken && authHeader !== `Bearer ${expectedToken}`) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    console.log("[v0] Zapier webhook received:", body)

    // Extract expense data from Zapier payload
    const { amount, description, merchant, date, userId } = body

    // Validate required fields
    if (!amount || amount <= 0) {
      return NextResponse.json({ success: false, error: "Invalid amount" }, { status: 400 })
    }

    // Classify expense using OpenAI
    console.log("[v0] Classifying expense with OpenAI...")
    const classification = await classifyExpense({
      amount: Number.parseFloat(amount),
      description,
      merchant,
      date,
    })

    // Save to database with classification
    const savedExpense = await saveExpense({
      userId: userId || "default-user",
      amount: Number.parseFloat(amount),
      date: date || new Date().toISOString(),
      ...classification,
    })

    // Send notification about classified expense
    await sendNotification({
      userId: savedExpense.userId,
      expenseId: savedExpense.id,
      category: classification.category,
      amount: savedExpense.amount,
      priority: classification.priority,
    })

    console.log("[v0] Expense classified and saved:", savedExpense)

    return NextResponse.json({
      success: true,
      expense: savedExpense,
      classification,
      message: "Expense classified and saved successfully",
    })
  } catch (error) {
    console.error("[v0] Zapier webhook error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to process expense",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

// Mock database save function
// TODO: Replace with actual database integration (Supabase/Neon)
async function saveExpense(expense: any) {
  console.log("[v0] Saving expense to database...", expense)

  // In production, insert into database:
  // const { data } = await supabase.from('expenses').insert(expense).select().single()
  // return data

  return {
    id: `exp_${Date.now()}`,
    ...expense,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
}

// Mock notification function
// TODO: Replace with actual notification system (email/push)
async function sendNotification(data: {
  userId: string
  expenseId: string
  category: string
  amount: number
  priority: string
}) {
  console.log("[v0] Sending notification...", data)

  // In production, send actual notification:
  // - High priority: Immediate push notification
  // - Medium/Low: Daily digest email
  // - Could integrate with Slack, email, SMS, etc.

  if (data.priority === "high") {
    console.log(`[v0] 🔴 HIGH PRIORITY: ${data.category} expense of $${data.amount}`)
  }

  return { sent: true, channel: "mock" }
}

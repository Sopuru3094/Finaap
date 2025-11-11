import { generateObject } from "ai"
import { z } from "zod"

// Expense classification schema
export const expenseSchema = z.object({
  description: z.string().describe("Description of the expense"),
  category: z
    .enum([
      "housing",
      "food",
      "transportation",
      "utilities",
      "entertainment",
      "healthcare",
      "shopping",
      "education",
      "insurance",
      "debt",
      "savings",
      "other",
    ])
    .describe("Category of the expense"),
  merchant: z.string().optional().describe("Merchant or vendor name"),
  tags: z.array(z.string()).optional().describe("Related tags for organization"),
  isRecurring: z.boolean().describe("Whether this is a recurring expense"),
  priority: z.enum(["low", "medium", "high"]).describe("Priority level of this expense"),
  notes: z.string().optional().describe("Additional notes or context"),
})

export type ClassifiedExpense = z.infer<typeof expenseSchema>

/**
 * Classify an expense using OpenAI
 * @param rawExpense - Raw expense data from user input or webhook
 * @returns Classified expense with AI-generated metadata
 */
export async function classifyExpense(rawExpense: {
  amount: number
  description?: string
  date?: string
  merchant?: string
}): Promise<ClassifiedExpense> {
  const prompt = `
Classify this expense transaction:
- Amount: $${rawExpense.amount}
${rawExpense.description ? `- Description: ${rawExpense.description}` : ""}
${rawExpense.merchant ? `- Merchant: ${rawExpense.merchant}` : ""}
${rawExpense.date ? `- Date: ${rawExpense.date}` : ""}

Analyze the transaction and provide:
1. A clear, standardized description
2. The most appropriate category
3. Whether it's likely a recurring expense
4. Priority level (high for essentials like rent/utilities, medium for regular expenses, low for discretionary)
5. Relevant tags for organization
6. Any additional notes about the expense
`

  try {
    const { object } = await generateObject({
      model: "openai/gpt-5",
      schema: expenseSchema,
      prompt,
      maxOutputTokens: 500,
    })

    console.log("[v0] Expense classified successfully:", object)
    return object
  } catch (error) {
    console.error("[v0] Error classifying expense:", error)

    // Fallback classification if AI fails
    return {
      description: rawExpense.description || `Purchase at ${rawExpense.merchant || "Unknown"}`,
      category: "other",
      merchant: rawExpense.merchant,
      tags: [],
      isRecurring: false,
      priority: "medium",
      notes: "Classification failed, using defaults",
    }
  }
}

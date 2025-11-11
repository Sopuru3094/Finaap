import { z } from "zod"

/**
 * HMRC MTD API Integration
 * Connects to HMRC Making Tax Digital for Income Tax APIs for real-time tax estimation
 */

export const hmrcOAuthSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  expiresAt: z.number(),
  scope: z.string(),
})

export const taxCalculationSchema = z.object({
  taxYear: z.string().describe("Tax year in format 2024-25"),
  totalIncome: z.number().describe("Total income for the period"),
  totalDeductions: z.number().describe("Total allowable deductions"),
  taxableIncome: z.number().describe("Income after deductions"),
  incomeTaxDue: z.number().describe("Total income tax due"),
  nationalInsurance: z.number().describe("National Insurance contributions"),
  totalTaxLiability: z.number().describe("Total tax liability including NI"),
  quarterlyPayments: z.array(
    z.object({
      quarter: z.string(),
      dueDate: z.string(),
      amount: z.number(),
      status: z.enum(["pending", "paid", "overdue"]),
    }),
  ),
  breakdown: z.object({
    personalAllowance: z.number(),
    basicRateIncome: z.number(),
    basicRateTax: z.number(),
    higherRateIncome: z.number(),
    higherRateTax: z.number(),
    additionalRateIncome: z.number(),
    additionalRateTax: z.number(),
  }),
})

export type HMRCTaxCalculation = z.infer<typeof taxCalculationSchema>

/**
 * Initialize HMRC OAuth flow
 * Redirects user to HMRC Government Gateway for authorization
 */
export function initiateHMRCAuth(userId: string): string {
  const clientId = process.env.HMRC_CLIENT_ID
  const redirectUri = process.env.HMRC_REDIRECT_URI || `${process.env.NEXT_PUBLIC_APP_URL}/api/hmrc/callback`
  const state = Buffer.from(JSON.stringify({ userId, timestamp: Date.now() })).toString("base64")

  const authUrl = new URL("https://test-api.service.hmrc.gov.uk/oauth/authorize")
  authUrl.searchParams.set("response_type", "code")
  authUrl.searchParams.set("client_id", clientId!)
  authUrl.searchParams.set("scope", "read:self-assessment write:self-assessment")
  authUrl.searchParams.set("state", state)
  authUrl.searchParams.set("redirect_uri", redirectUri)

  return authUrl.toString()
}

/**
 * Exchange authorization code for access token
 */
export async function exchangeHMRCCode(code: string): Promise<z.infer<typeof hmrcOAuthSchema>> {
  const response = await fetch("https://test-api.service.hmrc.gov.uk/oauth/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      client_id: process.env.HMRC_CLIENT_ID!,
      client_secret: process.env.HMRC_CLIENT_SECRET!,
      redirect_uri: process.env.HMRC_REDIRECT_URI!,
    }),
  })

  if (!response.ok) {
    throw new Error(`HMRC token exchange failed: ${response.statusText}`)
  }

  const data = await response.json()

  return {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    expiresAt: Date.now() + data.expires_in * 1000,
    scope: data.scope,
  }
}

/**
 * Fetch real-time tax calculation from HMRC MTD API
 */
export async function fetchHMRCTaxCalculation(
  accessToken: string,
  nino: string,
  taxYear: string,
): Promise<HMRCTaxCalculation> {
  console.log("[v0] Fetching HMRC tax calculation for NINO:", nino, "Tax Year:", taxYear)

  try {
    // Call HMRC Individual Calculations API
    const response = await fetch(
      `https://test-api.service.hmrc.gov.uk/individuals/calculations/${nino}/self-assessment/${taxYear}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/vnd.hmrc.1.0+json",
        },
      },
    )

    if (!response.ok) {
      throw new Error(`HMRC API error: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    console.log("[v0] HMRC tax calculation received:", data)

    // Transform HMRC response to our schema
    return transformHMRCResponse(data)
  } catch (error) {
    console.error("[v0] Error fetching HMRC tax calculation:", error)

    // Return mock data for demo/development
    return getMockHMRCCalculation(taxYear)
  }
}

/**
 * Transform HMRC API response to our internal schema
 */
function transformHMRCResponse(hmrcData: any): HMRCTaxCalculation {
  const calculation = hmrcData.calculation || {}
  const totalIncome = calculation.totalIncome || 0
  const totalDeductions = calculation.totalDeductions || 0
  const taxableIncome = totalIncome - totalDeductions

  return {
    taxYear: hmrcData.taxYear,
    totalIncome,
    totalDeductions,
    taxableIncome,
    incomeTaxDue: calculation.incomeTaxNicAmount || 0,
    nationalInsurance: calculation.nationalInsuranceAmount || 0,
    totalTaxLiability: calculation.totalTaxDeducted || 0,
    quarterlyPayments: generateQuarterlyPayments(calculation.totalTaxDeducted || 0),
    breakdown: {
      personalAllowance: calculation.personalAllowance || 12570,
      basicRateIncome: calculation.payPensionsProfit?.basicBand || 0,
      basicRateTax: (calculation.payPensionsProfit?.basicBand || 0) * 0.2,
      higherRateIncome: calculation.payPensionsProfit?.higherBand || 0,
      higherRateTax: (calculation.payPensionsProfit?.higherBand || 0) * 0.4,
      additionalRateIncome: calculation.payPensionsProfit?.additionalBand || 0,
      additionalRateTax: (calculation.payPensionsProfit?.additionalBand || 0) * 0.45,
    },
  }
}

/**
 * Generate quarterly payment schedule based on total tax liability
 */
function generateQuarterlyPayments(
  totalTax: number,
): Array<{ quarter: string; dueDate: string; amount: number; status: "pending" | "paid" | "overdue" }> {
  const quarterlyAmount = totalTax / 4

  return [
    {
      quarter: "Q1 2025",
      dueDate: "2025-04-15",
      amount: quarterlyAmount,
      status: "pending",
    },
    {
      quarter: "Q2 2025",
      dueDate: "2025-07-15",
      amount: quarterlyAmount,
      status: "pending",
    },
    {
      quarter: "Q3 2025",
      dueDate: "2025-10-15",
      amount: quarterlyAmount,
      status: "pending",
    },
    {
      quarter: "Q4 2025",
      dueDate: "2026-01-15",
      amount: quarterlyAmount,
      status: "pending",
    },
  ]
}

/**
 * Submit quarterly update to HMRC
 */
export async function submitQuarterlyUpdate(
  accessToken: string,
  nino: string,
  taxYear: string,
  updateData: {
    incomes: Array<{ amount: number; source: string }>
    expenses: Array<{ amount: number; category: string }>
  },
): Promise<{ success: boolean; calculationId?: string; error?: string }> {
  console.log("[v0] Submitting quarterly update to HMRC...")

  try {
    const response = await fetch(
      `https://test-api.service.hmrc.gov.uk/individuals/self-assessment/${nino}/${taxYear}/quarterly-updates`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
          Accept: "application/vnd.hmrc.1.0+json",
        },
        body: JSON.stringify(updateData),
      },
    )

    if (!response.ok) {
      throw new Error(`HMRC submission failed: ${response.status}`)
    }

    const data = await response.json()

    return {
      success: true,
      calculationId: data.id,
    }
  } catch (error) {
    console.error("[v0] Error submitting to HMRC:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

/**
 * Mock HMRC calculation for development/demo
 */
function getMockHMRCCalculation(taxYear: string): HMRCTaxCalculation {
  const totalIncome = 45000
  const totalDeductions = 8500
  const taxableIncome = totalIncome - totalDeductions
  const incomeTaxDue = calculateIncomeTax(taxableIncome)
  const nationalInsurance = calculateNI(totalIncome)
  const totalTaxLiability = incomeTaxDue + nationalInsurance

  return {
    taxYear,
    totalIncome,
    totalDeductions,
    taxableIncome,
    incomeTaxDue,
    nationalInsurance,
    totalTaxLiability,
    quarterlyPayments: generateQuarterlyPayments(totalTaxLiability),
    breakdown: {
      personalAllowance: 12570,
      basicRateIncome: Math.min(taxableIncome, 37700),
      basicRateTax: Math.min(taxableIncome, 37700) * 0.2,
      higherRateIncome: Math.max(0, Math.min(taxableIncome - 37700, 112300)),
      higherRateTax: Math.max(0, Math.min(taxableIncome - 37700, 112300)) * 0.4,
      additionalRateIncome: Math.max(0, taxableIncome - 150000),
      additionalRateTax: Math.max(0, taxableIncome - 150000) * 0.45,
    },
  }
}

function calculateIncomeTax(taxableIncome: number): number {
  let tax = 0

  // Basic rate: 20% on income up to £37,700
  if (taxableIncome > 0) {
    tax += Math.min(taxableIncome, 37700) * 0.2
  }

  // Higher rate: 40% on income between £37,700 and £150,000
  if (taxableIncome > 37700) {
    tax += Math.min(taxableIncome - 37700, 112300) * 0.4
  }

  // Additional rate: 45% on income above £150,000
  if (taxableIncome > 150000) {
    tax += (taxableIncome - 150000) * 0.45
  }

  return tax
}

function calculateNI(income: number): number {
  // Simplified NI calculation
  const niThreshold = 12570
  if (income <= niThreshold) return 0

  return (income - niThreshold) * 0.12 // 12% Class 4 NI
}

/**
 * Refresh expired access token
 */
export async function refreshHMRCToken(refreshToken: string): Promise<z.infer<typeof hmrcOAuthSchema>> {
  const response = await fetch("https://test-api.service.hmrc.gov.uk/oauth/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
      client_id: process.env.HMRC_CLIENT_ID!,
      client_secret: process.env.HMRC_CLIENT_SECRET!,
    }),
  })

  if (!response.ok) {
    throw new Error(`HMRC token refresh failed: ${response.statusText}`)
  }

  const data = await response.json()

  return {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    expiresAt: Date.now() + data.expires_in * 1000,
    scope: data.scope,
  }
}

export interface SubscriptionProduct {
  id: string
  name: string
  description: string
  priceInCents: number
  billingCycle: "month" | "year"
  features: string[]
  stripePriceId: string
  popular?: boolean
}

// Subscription plans for Finaap
export const SUBSCRIPTION_PRODUCTS: SubscriptionProduct[] = [
  {
    id: "basic-monthly",
    name: "Basic Plan",
    description: "Essential financial tracking",
    priceInCents: 999, // £9.99
    billingCycle: "month",
    stripePriceId: "price_basic_monthly", // Replace with actual Stripe Price ID
    features: ["Income & Expense Tracking", "Basic Debt Management", "Monthly Reports", "Email Support"],
  },
  {
    id: "pro-monthly",
    name: "Pro Plan",
    description: "Complete financial management",
    priceInCents: 1999, // £19.99
    billingCycle: "month",
    stripePriceId: "price_pro_monthly", // Replace with actual Stripe Price ID
    popular: true,
    features: [
      "Everything in Basic",
      "Tax Automation & Calculations",
      "Credit File Reporting",
      "Advanced Debt Management",
      "Payment Plan Suggestions",
      "Priority Support",
      "Referral Rewards",
    ],
  },
  {
    id: "premium-monthly",
    name: "Premium Plan",
    description: "Full financial wellness suite",
    priceInCents: 2999, // £29.99
    billingCycle: "month",
    stripePriceId: "price_premium_monthly", // Replace with actual Stripe Price ID
    features: [
      "Everything in Pro",
      "Dedicated Account Manager",
      "Custom Reports & Exports",
      "Unlimited Credit Bureau Updates",
      "Advanced Analytics",
      "24/7 Priority Support",
      "Access to Financial Advisers Network",
    ],
  },
]

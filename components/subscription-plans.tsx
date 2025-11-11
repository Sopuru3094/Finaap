"use client"

import { SUBSCRIPTION_PRODUCTS } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"

interface SubscriptionPlansProps {
  selectedPlan: string | null
  onSelectPlan: (planId: string) => void
}

export function SubscriptionPlans({ selectedPlan, onSelectPlan }: SubscriptionPlansProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="mb-2 font-semibold text-foreground">Choose Your Plan</h3>
        <p className="text-sm text-muted-foreground">Select the plan that best fits your financial needs</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {SUBSCRIPTION_PRODUCTS.map((plan) => (
          <Card
            key={plan.id}
            className={`relative cursor-pointer p-6 transition-all ${
              selectedPlan === plan.id ? "border-2 border-accent shadow-lg" : "border-border hover:border-accent/50"
            }`}
            onClick={() => onSelectPlan(plan.id)}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                Most Popular
              </div>
            )}

            <div className="mb-4">
              <h4 className="text-xl font-bold text-foreground">{plan.name}</h4>
              <p className="text-sm text-muted-foreground">{plan.description}</p>
            </div>

            <div className="mb-6">
              <span className="text-3xl font-bold text-foreground">£{(plan.priceInCents / 100).toFixed(2)}</span>
              <span className="text-muted-foreground">/{plan.billingCycle}</span>
            </div>

            <ul className="mb-6 space-y-3">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <Check className="size-5 shrink-0 text-accent" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <Button className="w-full" variant={selectedPlan === plan.id ? "default" : "outline"}>
              {selectedPlan === plan.id ? "Selected" : "Select Plan"}
            </Button>
          </Card>
        ))}
      </div>

      <div className="rounded-lg border border-amber-500/50 bg-amber-500/5 p-3 text-xs text-muted-foreground">
        <p className="font-semibold text-foreground">30-Day Money-Back Guarantee</p>
        <p className="mt-1">Try Finaap risk-free. Cancel anytime within 30 days for a full refund.</p>
      </div>
    </div>
  )
}

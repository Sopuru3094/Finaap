"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { CreditCard, FileText, CheckCircle2 } from "lucide-react"
import Image from "next/image"
import { SubscriptionPlans } from "@/components/subscription-plans"

export default function SignupPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    fullName: "",
    dateOfBirth: "",
    email: "",
    password: "",
    confirmPassword: "",
    creditReportingConsent: false,
    services: [] as string[], // 'tax', 'debt', or both
    selectedPlan: null as string | null,
    acceptedTerms: false,
    acceptedPrivacy: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.creditReportingConsent && step === 4) {
      console.log("[v0] Initiating credit bureau reporting for:", formData.fullName)
      // This would call the API to upload debt data to Experian, TransUnion, Equifax
      // using customer name and DOB
      await fetch("/api/credit-reporting/auto-upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.fullName,
          dateOfBirth: formData.dateOfBirth,
          services: formData.services,
        }),
      })
    }

    // Redirect to dashboard after signup
    window.location.href = "/dashboard"
  }

  const toggleService = (service: string) => {
    setFormData({
      ...formData,
      services: formData.services.includes(service)
        ? formData.services.filter((s) => s !== service)
        : [...formData.services, service],
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo */}
        <div className="flex justify-center">
          <Link href="/">
            <Image
              src="/images/finaap-logo.png"
              alt="Finaap"
              width={160}
              height={50}
              className="h-12 w-auto object-contain"
              priority
            />
          </Link>
        </div>

        {/* Form */}
        <div className="rounded-xl border border-border bg-card p-8 shadow-sm">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Create your account</h1>
            <p className="text-sm text-muted-foreground">
              {step === 1
                ? "Start your journey to financial freedom"
                : step === 2
                  ? "Select the services you need"
                  : step === 3
                    ? "Choose your subscription plan"
                    : "Complete your profile for credit reporting"}
            </p>
          </div>

          <div className="mb-6 flex items-center justify-center gap-2">
            <div className={`size-2 rounded-full ${step === 1 ? "bg-accent" : "bg-muted"}`} />
            <div className={`size-2 rounded-full ${step === 2 ? "bg-accent" : "bg-muted"}`} />
            <div className={`size-2 rounded-full ${step === 3 ? "bg-accent" : "bg-muted"}`} />
            <div className={`size-2 rounded-full ${step === 4 ? "bg-accent" : "bg-muted"}`} />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {step === 1 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name (as per ID)</Label>
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="John Michael Doe"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    required
                  />
                  <p className="text-xs text-muted-foreground">Required for credit bureau reporting</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                    required
                  />
                  <p className="text-xs text-muted-foreground">Used to verify your identity with credit bureaus</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm Password</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    required
                  />
                </div>

                <Button type="button" className="w-full" onClick={() => setStep(2)}>
                  Continue
                </Button>
              </>
            )}

            {step === 2 && (
              <>
                <div className="space-y-4">
                  <div>
                    <h3 className="mb-2 font-semibold text-foreground">Select Services</h3>
                    <p className="text-sm text-muted-foreground">Choose which services you need help with</p>
                  </div>

                  <div className="space-y-3">
                    {/* Debt Service Card */}
                    <button
                      type="button"
                      onClick={() => toggleService("debt")}
                      className={`w-full rounded-lg border-2 p-4 text-left transition-all ${
                        formData.services.includes("debt")
                          ? "border-accent bg-accent/5"
                          : "border-border bg-card hover:border-accent/50"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                          <CreditCard className="size-5 text-accent" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-foreground">Debt Management</h4>
                            {formData.services.includes("debt") && <CheckCircle2 className="size-5 text-accent" />}
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">
                            Track debts, create payment plans, and improve credit score
                          </p>
                        </div>
                      </div>
                    </button>

                    {/* Tax Service Card */}
                    <button
                      type="button"
                      onClick={() => toggleService("tax")}
                      className={`w-full rounded-lg border-2 p-4 text-left transition-all ${
                        formData.services.includes("tax")
                          ? "border-accent bg-accent/5"
                          : "border-border bg-card hover:border-accent/50"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                          <FileText className="size-5 text-accent" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-foreground">Tax Automation</h4>
                            {formData.services.includes("tax") && <CheckCircle2 className="size-5 text-accent" />}
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">
                            Calculate quarterly taxes, track deductions, and manage payments
                          </p>
                        </div>
                      </div>
                    </button>
                  </div>

                  <div className="rounded-lg border border-muted bg-muted/30 p-3 text-xs text-muted-foreground">
                    <p className="font-semibold text-foreground">Important Disclaimer</p>
                    <p className="mt-1">
                      Finaap provides tools and information but does not provide financial advice. For personalized
                      financial or debt advice, please consult with a qualified financial adviser or debt charity.
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button type="button" variant="outline" className="w-full bg-transparent" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button
                    type="button"
                    className="w-full"
                    onClick={() => setStep(3)}
                    disabled={formData.services.length === 0}
                  >
                    Continue
                  </Button>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <SubscriptionPlans
                  selectedPlan={formData.selectedPlan}
                  onSelectPlan={(planId) => setFormData({ ...formData, selectedPlan: planId })}
                />

                <div className="space-y-3 rounded-lg border border-border bg-muted/50 p-4">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="terms"
                      checked={formData.acceptedTerms}
                      onCheckedChange={(checked) => setFormData({ ...formData, acceptedTerms: checked as boolean })}
                    />
                    <Label htmlFor="terms" className="cursor-pointer text-sm font-normal leading-tight">
                      I accept the{" "}
                      <Link href="/terms" className="text-accent underline hover:text-accent/80">
                        Terms & Conditions
                      </Link>
                    </Label>
                  </div>

                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="privacy"
                      checked={formData.acceptedPrivacy}
                      onCheckedChange={(checked) => setFormData({ ...formData, acceptedPrivacy: checked as boolean })}
                    />
                    <Label htmlFor="privacy" className="cursor-pointer text-sm font-normal leading-tight">
                      I have read and agree to the{" "}
                      <Link href="/privacy" className="text-accent underline hover:text-accent/80">
                        Privacy Policy
                      </Link>
                    </Label>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button type="button" variant="outline" className="w-full bg-transparent" onClick={() => setStep(2)}>
                    Back
                  </Button>
                  <Button
                    type="button"
                    className="w-full"
                    onClick={() => setStep(4)}
                    disabled={!formData.selectedPlan || !formData.acceptedTerms || !formData.acceptedPrivacy}
                  >
                    Continue
                  </Button>
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <div className="space-y-4 rounded-lg border border-border bg-muted/50 p-4">
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground">Credit File Reporting</h3>
                    <p className="text-sm text-muted-foreground">
                      We will automatically report your debt repayment history to credit bureaus to help improve your
                      credit score as you make payments.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="creditReporting"
                        checked={formData.creditReportingConsent}
                        onCheckedChange={(checked) =>
                          setFormData({ ...formData, creditReportingConsent: checked as boolean })
                        }
                      />
                      <div className="space-y-1">
                        <Label htmlFor="creditReporting" className="cursor-pointer font-normal leading-tight">
                          I consent to Finaap reporting my debt and payment information to:
                        </Label>
                        <ul className="ml-1 space-y-1 text-xs text-muted-foreground">
                          <li>• Experian</li>
                          <li>• TransUnion</li>
                          <li>• Equifax</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-md bg-accent/10 p-3 text-xs text-muted-foreground">
                    <p className="font-semibold text-foreground">What we report:</p>
                    <ul className="ml-4 mt-1 list-disc space-y-1">
                      <li>Debts still within 6-year default period</li>
                      <li>Payment history and consistency</li>
                      <li>Current debt balances</li>
                      <li>Account status updates</li>
                    </ul>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button type="button" variant="outline" className="w-full bg-transparent" onClick={() => setStep(3)}>
                    Back
                  </Button>
                  <Button type="submit" className="w-full">
                    Create account
                  </Button>
                </div>
              </>
            )}
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-accent hover:underline">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

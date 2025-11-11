"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { AlertCircle, CheckCircle2, Clock, FileText, RefreshCw, Shield } from "lucide-react"

const mockCreditReportingData = [
  {
    id: 1,
    debtName: "Credit Card - Visa",
    balance: 3250.0,
    defaultDate: "2020-03-15",
    sixYearExpiry: "2026-03-15",
    daysRemaining: 426,
    isReporting: true,
    reportingTo: ["Experian", "TransUnion", "Equifax"],
    lastReported: "2025-01-05",
    status: "active",
  },
  {
    id: 2,
    debtName: "Personal Loan",
    balance: 5800.0,
    defaultDate: "2019-08-22",
    sixYearExpiry: "2025-08-22",
    daysRemaining: 224,
    isReporting: true,
    reportingTo: ["Experian", "TransUnion"],
    lastReported: "2025-01-03",
    status: "active",
  },
  {
    id: 3,
    debtName: "Utility Bill - Electric",
    balance: 420.0,
    defaultDate: "2018-12-10",
    sixYearExpiry: "2024-12-10",
    daysRemaining: -31,
    isReporting: false,
    reportingTo: [],
    lastReported: "2024-12-10",
    status: "expired",
  },
]

export default function CreditReportingPage() {
  const [debts, setDebts] = useState(mockCreditReportingData)
  const [autoReporting, setAutoReporting] = useState(true)

  const activeDebts = debts.filter((d) => d.status === "active")
  const expiredDebts = debts.filter((d) => d.status === "expired")

  const handleToggleReporting = (debtId: number) => {
    setDebts(debts.map((debt) => (debt.id === debtId ? { ...debt, isReporting: !debt.isReporting } : debt)))
  }

  const handleSyncNow = async () => {
    console.log("[v0] Syncing debt data with credit bureaus...")
    // API call to sync with Experian, TransUnion, Equifax
    await fetch("/api/credit-reporting/sync", {
      method: "POST",
    })
  }

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Credit File Reporting</h1>
            <p className="text-muted-foreground">Manage what we report to credit bureaus</p>
          </div>
          <Button className="gap-2" onClick={handleSyncNow}>
            <RefreshCw className="size-4" />
            Sync Now
          </Button>
        </div>

        {/* Info Banner */}
        <Card className="border-accent/50 bg-accent/5 p-4">
          <div className="flex gap-3">
            <Shield className="size-5 shrink-0 text-accent" />
            <div className="space-y-1">
              <h3 className="font-semibold text-foreground">Automatic Credit Bureau Reporting</h3>
              <p className="text-sm text-muted-foreground">
                We automatically report your debt and payment activity to Experian, TransUnion, and Equifax using your
                name and date of birth. Only debts within the 6-year default period are reported.
              </p>
            </div>
          </div>
        </Card>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Currently Reporting</p>
                <h3 className="mt-2 text-2xl font-bold text-foreground">{activeDebts.length}</h3>
              </div>
              <div className="flex size-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <FileText className="size-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Expired (6+ Years)</p>
                <h3 className="mt-2 text-2xl font-bold text-foreground">{expiredDebts.length}</h3>
              </div>
              <div className="flex size-12 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <Clock className="size-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Credit Bureaus</p>
                <h3 className="mt-2 text-2xl font-bold text-foreground">3</h3>
              </div>
              <div className="flex size-12 items-center justify-center rounded-lg bg-chart-3/10 text-chart-3">
                <Shield className="size-6" />
              </div>
            </div>
          </Card>
        </div>

        {/* Auto-Reporting Toggle */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="auto-reporting" className="text-base font-semibold">
                Automatic Reporting
              </Label>
              <p className="text-sm text-muted-foreground">Automatically sync debt updates to credit bureaus monthly</p>
            </div>
            <Switch id="auto-reporting" checked={autoReporting} onCheckedChange={setAutoReporting} />
          </div>
        </Card>

        {/* Active Reporting Debts */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">Currently Reporting ({activeDebts.length})</h2>

          {activeDebts.map((debt) => (
            <Card key={debt.id} className="p-6">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-foreground">{debt.debtName}</h3>
                    <p className="text-sm text-muted-foreground">Balance: £{debt.balance.toFixed(2)}</p>
                  </div>
                  <Badge variant={debt.isReporting ? "default" : "secondary"} className="gap-1">
                    {debt.isReporting ? (
                      <>
                        <CheckCircle2 className="size-3" />
                        Reporting
                      </>
                    ) : (
                      <>
                        <AlertCircle className="size-3" />
                        Paused
                      </>
                    )}
                  </Badge>
                </div>

                {/* 6-Year Timeline */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Time until 6-year expiry</span>
                    <span className="font-medium text-foreground">
                      {debt.daysRemaining} days ({Math.floor(debt.daysRemaining / 365)} years)
                    </span>
                  </div>
                  <Progress value={(1 - debt.daysRemaining / (6 * 365)) * 100} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Default: {new Date(debt.defaultDate).toLocaleDateString()}</span>
                    <span>Expires: {new Date(debt.sixYearExpiry).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Reporting To */}
                <div className="rounded-lg border border-border bg-muted/30 p-3">
                  <p className="mb-2 text-sm font-medium text-foreground">Reporting to:</p>
                  <div className="flex flex-wrap gap-2">
                    {debt.reportingTo.map((bureau) => (
                      <Badge key={bureau} variant="outline" className="bg-background">
                        {bureau}
                      </Badge>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">Last reported: {debt.lastReported}</p>
                </div>

                {/* Toggle */}
                <div className="flex items-center justify-between border-t border-border pt-4">
                  <p className="text-sm text-muted-foreground">Include in credit reporting</p>
                  <Switch checked={debt.isReporting} onCheckedChange={() => handleToggleReporting(debt.id)} />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Expired Debts */}
        {expiredDebts.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">Expired - Not Reporting ({expiredDebts.length})</h2>

            {expiredDebts.map((debt) => (
              <Card key={debt.id} className="border-muted bg-muted/20 p-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-muted-foreground">{debt.debtName}</h3>
                      <p className="text-sm text-muted-foreground">Balance: £{debt.balance.toFixed(2)}</p>
                    </div>
                    <Badge variant="secondary" className="gap-1">
                      <CheckCircle2 className="size-3" />
                      Expired
                    </Badge>
                  </div>

                  <div className="rounded-lg border border-border bg-background p-3">
                    <p className="text-sm text-muted-foreground">
                      This debt is no longer reported as it has been more than 6 years since the default date (
                      {new Date(debt.defaultDate).toLocaleDateString()}).
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardShell>
  )
}

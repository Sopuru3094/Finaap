"use client"

import type React from "react"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Plus, TrendingDown, AlertCircle, Calendar } from "lucide-react"

const mockDebts = [
  {
    id: 1,
    name: "Credit Card - Visa",
    type: "Credit Card",
    balance: 3250.0,
    initialAmount: 5000.0,
    interestRate: 18.99,
    minimumPayment: 125.0,
    dueDate: "2025-01-25",
    defaultDate: "2020-03-15",
    isWithinSixYears: true,
  },
  {
    id: 2,
    name: "Student Loan",
    type: "Student Loan",
    balance: 15800.0,
    initialAmount: 25000.0,
    interestRate: 4.5,
    minimumPayment: 250.0,
    dueDate: "2025-01-15",
    defaultDate: "2019-08-22",
    isWithinSixYears: true,
  },
  {
    id: 3,
    name: "Car Loan",
    type: "Auto Loan",
    balance: 8200.0,
    initialAmount: 18000.0,
    interestRate: 6.25,
    minimumPayment: 385.0,
    dueDate: "2025-01-20",
    defaultDate: "2021-06-10",
    isWithinSixYears: true,
  },
]

export default function DebtPage() {
  const [debts, setDebts] = useState(mockDebts)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const totalDebt = debts.reduce((sum, debt) => sum + debt.balance, 0)
  const totalMinimumPayment = debts.reduce((sum, debt) => sum + debt.minimumPayment, 0)
  const totalPaid = debts.reduce((sum, debt) => sum + (debt.initialAmount - debt.balance), 0)
  const totalInitial = debts.reduce((sum, debt) => sum + debt.initialAmount, 0)
  const progressPercentage = (totalPaid / totalInitial) * 100
  const debtsBeingReported = debts.filter((d) => d.isWithinSixYears).length

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Debt Tracker</h1>
            <p className="text-muted-foreground">Monitor and manage all your debts in one place</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="size-4" />
                Add Debt
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Debt</DialogTitle>
              </DialogHeader>
              <AddDebtForm
                onAdd={(debt) => {
                  setDebts([{ id: Date.now(), ...debt }, ...debts])
                  setIsAddDialogOpen(false)
                }}
              />
            </DialogContent>
          </Dialog>
        </div>

        <Card className="border-amber-500/50 bg-amber-500/5 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="size-5 shrink-0 text-amber-500" />
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium text-foreground">Important Disclaimer</p>
              <p className="text-sm text-muted-foreground">
                Finaap provides tools and information for financial management purposes only. This is not financial
                advice. For personalized debt advice or help negotiating payment plans with creditors, please contact a
                qualified debt adviser. Visit our{" "}
                <a href="/dashboard/debt-advisers" className="font-medium text-amber-500 hover:underline">
                  Debt Advisers
                </a>{" "}
                page for free professional support.
              </p>
            </div>
          </div>
        </Card>

        {debtsBeingReported > 0 && (
          <Card className="border-accent/50 bg-accent/5 p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="size-5 shrink-0 text-accent" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  {debtsBeingReported} {debtsBeingReported === 1 ? "debt is" : "debts are"} being reported to credit
                  bureaus
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  These debts are within the 6-year default period. View details in{" "}
                  <a href="/dashboard/credit-reporting" className="font-medium text-accent hover:underline">
                    Credit Reporting
                  </a>
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Debt</p>
                <h3 className="mt-2 text-2xl font-bold text-foreground">${totalDebt.toFixed(2)}</h3>
              </div>
              <div className="flex size-12 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                <CreditCard className="size-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Monthly Minimum</p>
                <h3 className="mt-2 text-2xl font-bold text-foreground">${totalMinimumPayment.toFixed(2)}</h3>
              </div>
              <div className="flex size-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <TrendingDown className="size-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Paid Off</p>
                <h3 className="mt-2 text-2xl font-bold text-chart-3">${totalPaid.toFixed(2)}</h3>
              </div>
              <div className="flex size-12 items-center justify-center rounded-lg bg-chart-3/10 text-chart-3">
                <TrendingDown className="size-6" />
              </div>
            </div>
          </Card>
        </div>

        {/* Overall Progress */}
        <Card className="p-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Overall Debt Progress</h3>
              <p className="text-sm text-muted-foreground">
                You've paid off {progressPercentage.toFixed(1)}% of your total debt
              </p>
            </div>
            <div className="space-y-2">
              <Progress value={progressPercentage} className="h-3" />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>${totalPaid.toFixed(0)} paid</span>
                <span>${totalInitial.toFixed(0)} total</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Debts List */}
        <div className="space-y-4">
          {debts.length === 0 ? (
            <Card className="p-12">
              <div className="text-center">
                <CreditCard className="mx-auto size-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold text-foreground">No debts tracked</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Add your first debt to start tracking your progress
                </p>
                <Button className="mt-4 gap-2" onClick={() => setIsAddDialogOpen(true)}>
                  <Plus className="size-4" />
                  Add Debt
                </Button>
              </div>
            </Card>
          ) : (
            debts.map((debt) => <DebtCard key={debt.id} debt={debt} />)
          )}
        </div>
      </div>
    </DashboardShell>
  )
}

function DebtCard({ debt }: { debt: any }) {
  const progress = ((debt.initialAmount - debt.balance) / debt.initialAmount) * 100
  const daysUntilDue = Math.ceil((new Date(debt.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))

  const defaultDate = new Date(debt.defaultDate)
  const sixYearExpiry = new Date(defaultDate)
  sixYearExpiry.setFullYear(sixYearExpiry.getFullYear() + 6)
  const daysUntilExpiry = Math.ceil((sixYearExpiry.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))

  return (
    <Card className="p-6">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">{debt.name}</h3>
            <p className="text-sm text-muted-foreground">{debt.type}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-accent/10 px-3 py-1 text-sm font-medium text-accent">
              {debt.interestRate}% APR
            </div>
            {debt.isWithinSixYears && (
              <Badge variant="outline" className="gap-1 text-xs">
                <Calendar className="size-3" />
                Reporting
              </Badge>
            )}
          </div>
        </div>

        {/* Balance */}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Current Balance</p>
            <p className="text-3xl font-bold text-foreground">${debt.balance.toFixed(2)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Original</p>
            <p className="text-lg font-semibold text-muted-foreground">${debt.initialAmount.toFixed(2)}</p>
          </div>
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{progress.toFixed(1)}% paid off</span>
            <span>
              ${(debt.initialAmount - debt.balance).toFixed(0)} of ${debt.initialAmount.toFixed(0)}
            </span>
          </div>
        </div>

        {debt.isWithinSixYears && daysUntilExpiry > 0 && (
          <div className="rounded-lg border border-accent/30 bg-accent/5 p-3">
            <div className="flex items-start gap-2">
              <Calendar className="mt-0.5 size-4 shrink-0 text-accent" />
              <div className="flex-1 space-y-1">
                <p className="text-xs font-medium text-foreground">Credit File Reporting</p>
                <p className="text-xs text-muted-foreground">
                  Expires in {Math.floor(daysUntilExpiry / 365)} years ({daysUntilExpiry} days) • Default:{" "}
                  {defaultDate.toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Payment Info */}
        <div className="flex items-center justify-between border-t border-border pt-4">
          <div>
            <p className="text-sm text-muted-foreground">Minimum Payment</p>
            <p className="text-lg font-semibold text-foreground">${debt.minimumPayment.toFixed(2)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Next Due</p>
            <p className={`text-lg font-semibold ${daysUntilDue <= 7 ? "text-destructive" : "text-foreground"}`}>
              {daysUntilDue} days
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button variant="outline" className="flex-1 bg-transparent">
            Make Payment
          </Button>
          <Button variant="outline" className="flex-1 bg-transparent">
            View Details
          </Button>
        </div>
      </div>
    </Card>
  )
}

function AddDebtForm({ onAdd }: { onAdd: (debt: any) => void }) {
  const [formData, setFormData] = useState({
    name: "",
    type: "Credit Card",
    balance: "",
    initialAmount: "",
    interestRate: "",
    minimumPayment: "",
    dueDate: "",
    defaultDate: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const defaultDate = new Date(formData.defaultDate)
    const sixYearsLater = new Date(defaultDate)
    sixYearsLater.setFullYear(sixYearsLater.getFullYear() + 6)
    const isWithinSixYears = new Date() < sixYearsLater

    onAdd({
      ...formData,
      balance: Number.parseFloat(formData.balance),
      initialAmount: Number.parseFloat(formData.initialAmount),
      interestRate: Number.parseFloat(formData.interestRate),
      minimumPayment: Number.parseFloat(formData.minimumPayment),
      isWithinSixYears,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Debt Name</Label>
        <Input
          id="name"
          placeholder="e.g., Credit Card - Visa"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="type">Type</Label>
        <Input
          id="type"
          placeholder="e.g., Credit Card, Student Loan"
          value={formData.type}
          onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="balance">Current Balance</Label>
          <Input
            id="balance"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={formData.balance}
            onChange={(e) => setFormData({ ...formData, balance: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="initialAmount">Original Amount</Label>
          <Input
            id="initialAmount"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={formData.initialAmount}
            onChange={(e) => setFormData({ ...formData, initialAmount: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="interestRate">Interest Rate (%)</Label>
          <Input
            id="interestRate"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={formData.interestRate}
            onChange={(e) => setFormData({ ...formData, interestRate: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="minimumPayment">Min. Payment</Label>
          <Input
            id="minimumPayment"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={formData.minimumPayment}
            onChange={(e) => setFormData({ ...formData, minimumPayment: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="dueDate">Next Due Date</Label>
        <Input
          id="dueDate"
          type="date"
          value={formData.dueDate}
          onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="defaultDate">Default Date (for Credit Reporting)</Label>
        <Input
          id="defaultDate"
          type="date"
          value={formData.defaultDate}
          onChange={(e) => setFormData({ ...formData, defaultDate: e.target.value })}
          required
        />
        <p className="text-xs text-muted-foreground">
          Debts are reported to credit bureaus for 6 years from the default date
        </p>
      </div>

      <Button type="submit" className="w-full">
        Add Debt
      </Button>
    </form>
  )
}

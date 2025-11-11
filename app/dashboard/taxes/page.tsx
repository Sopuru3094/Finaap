"use client"

import type React from "react"
import { AlertCircle, Calculator, FileText, Plus, Receipt, ExternalLink, RefreshCw } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const quarters = [
  { id: "Q1", name: "Q1 2025", period: "Jan - Mar", dueDate: "Apr 15, 2025", status: "upcoming" },
  { id: "Q2", name: "Q2 2025", period: "Apr - Jun", dueDate: "Jun 15, 2025", status: "upcoming" },
  { id: "Q3", name: "Q3 2025", period: "Jul - Sep", dueDate: "Sep 15, 2025", status: "upcoming" },
  { id: "Q4", name: "Q4 2024", period: "Oct - Dec", dueDate: "Jan 15, 2025", status: "paid" },
]

const mockDeductions = [
  { id: 1, name: "Home Office", amount: 1250.0, category: "Business Expense", date: "2025-01-08", quarter: "Q1" },
  {
    id: 2,
    name: "Professional Software",
    amount: 89.99,
    category: "Business Expense",
    date: "2025-01-05",
    quarter: "Q1",
  },
  { id: 3, name: "Business Lunch", amount: 65.0, category: "Meals & Entertainment", date: "2025-01-03", quarter: "Q1" },
  { id: 4, name: "Conference Registration", amount: 450.0, category: "Education", date: "2024-12-15", quarter: "Q4" },
]

export default function TaxesPage() {
  const [deductions, setDeductions] = useState(mockDeductions)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [selectedQuarter, setSelectedQuarter] = useState("Q1")
  const [hmrcConnected, setHmrcConnected] = useState(false)
  const [hmrcCalculation, setHmrcCalculation] = useState<any>(null)
  const [isLoadingHMRC, setIsLoadingHMRC] = useState(false)

  useState(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get("hmrc") === "connected") {
      setHmrcConnected(true)
      fetchHMRCCalculation()
    }
  })

  const fetchHMRCCalculation = async () => {
    setIsLoadingHMRC(true)
    try {
      const response = await fetch("/api/hmrc/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: "current-user", taxYear: "2024-25" }),
      })

      const data = await response.json()
      if (data.success) {
        setHmrcCalculation(data.calculation)
        console.log("[v0] HMRC calculation loaded:", data.calculation)
      }
    } catch (error) {
      console.error("[v0] Error fetching HMRC data:", error)
    } finally {
      setIsLoadingHMRC(false)
    }
  }

  const connectToHMRC = () => {
    const userId = "current-user" // TODO: Get from auth context
    window.location.href = `/api/hmrc/auth?userId=${userId}`
  }

  const totalIncome = hmrcCalculation?.totalIncome || 22500.0
  const estimatedTaxRate = hmrcCalculation ? hmrcCalculation.incomeTaxDue / hmrcCalculation.taxableIncome : 0.25
  const totalDeductions =
    hmrcCalculation?.totalDeductions ||
    deductions.filter((d) => d.quarter === selectedQuarter).reduce((sum, d) => sum + d.amount, 0)
  const taxableIncome = hmrcCalculation?.taxableIncome || totalIncome - totalDeductions
  const estimatedTax = hmrcCalculation?.totalTaxLiability || taxableIncome * estimatedTaxRate

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Tax Automation</h1>
          <p className="text-muted-foreground">Automated quarterly tax calculations and deduction tracking</p>
        </div>

        {!hmrcConnected && (
          <Card className="border-accent/50 bg-accent/5 p-4">
            <div className="flex items-start gap-3">
              <ExternalLink className="size-5 shrink-0 text-accent" />
              <div className="flex-1 space-y-2">
                <p className="text-sm font-medium text-foreground">Connect to HMRC for Real-Time Tax Calculations</p>
                <p className="text-sm text-muted-foreground">
                  Link your HMRC account through Making Tax Digital (MTD) to get real-time tax estimates based on your
                  actual submitted data. This ensures accurate quarterly calculations and seamless reporting.
                </p>
                <Button onClick={connectToHMRC} className="gap-2">
                  <ExternalLink className="size-4" />
                  Connect HMRC MTD
                </Button>
              </div>
            </div>
          </Card>
        )}

        {hmrcConnected && (
          <Alert className="border-chart-3/50 bg-chart-3/5">
            <ExternalLink className="size-4 text-chart-3" />
            <AlertDescription className="flex items-center justify-between">
              <span className="text-sm text-foreground">Connected to HMRC MTD • Real-time calculations enabled</span>
              <Button variant="outline" size="sm" onClick={fetchHMRCCalculation} disabled={isLoadingHMRC}>
                <RefreshCw className={`size-4 ${isLoadingHMRC ? "animate-spin" : ""}`} />
                Refresh
              </Button>
            </AlertDescription>
          </Alert>
        )}

        <Card className="border-amber-500/50 bg-amber-500/5 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="size-5 shrink-0 text-amber-500" />
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium text-foreground">Important Tax Disclaimer</p>
              <p className="text-sm text-muted-foreground">
                Tax calculations provided are estimates only and do not constitute financial or tax advice. Please
                contact HMRC or a qualified tax professional to confirm your exact tax obligations before making any
                payments. Finaap is not responsible for any tax filing errors or omissions.
              </p>
            </div>
          </div>
        </Card>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="deductions">Deductions</TabsTrigger>
            <TabsTrigger value="quarterly">Quarterly Taxes</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Summary Cards */}
            <div className="grid gap-4 md:grid-cols-4">
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Income</p>
                    <h3 className="mt-2 text-2xl font-bold text-foreground">${totalIncome.toFixed(2)}</h3>
                  </div>
                  <div className="flex size-12 items-center justify-center rounded-lg bg-chart-3/10 text-chart-3">
                    <Calculator className="size-6" />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Deductions</p>
                    <h3 className="mt-2 text-2xl font-bold text-accent">${totalDeductions.toFixed(2)}</h3>
                  </div>
                  <div className="flex size-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Receipt className="size-6" />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Taxable Income</p>
                    <h3 className="mt-2 text-2xl font-bold text-foreground">${taxableIncome.toFixed(2)}</h3>
                  </div>
                  <div className="flex size-12 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    <FileText className="size-6" />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Est. Tax Owed</p>
                    <h3 className="mt-2 text-2xl font-bold text-destructive">${estimatedTax.toFixed(2)}</h3>
                  </div>
                  <div className="flex size-12 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                    <Calculator className="size-6" />
                  </div>
                </div>
              </Card>
            </div>

            {/* Tax Calculation Breakdown */}
            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">Tax Calculation Breakdown</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-sm text-muted-foreground">Gross Income</span>
                  <span className="font-semibold text-foreground">${totalIncome.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-sm text-muted-foreground">Total Deductions</span>
                  <span className="font-semibold text-accent">-${totalDeductions.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-sm text-muted-foreground">Taxable Income</span>
                  <span className="font-semibold text-foreground">${taxableIncome.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-sm text-muted-foreground">Tax Rate</span>
                  <span className="font-semibold text-foreground">{(estimatedTaxRate * 100).toFixed(0)}%</span>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="font-semibold text-foreground">Estimated Tax Owed</span>
                  <span className="text-xl font-bold text-destructive">${estimatedTax.toFixed(2)}</span>
                </div>
              </div>
            </Card>

            {/* Quarterly Overview */}
            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">Quarterly Tax Schedule</h3>
              <div className="space-y-3">
                {quarters.map((quarter) => (
                  <div
                    key={quarter.id}
                    className="flex items-center justify-between rounded-lg border border-border p-4"
                  >
                    <div>
                      <p className="font-semibold text-foreground">{quarter.name}</p>
                      <p className="text-sm text-muted-foreground">{quarter.period}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Due: {quarter.dueDate}</p>
                      <span
                        className={`inline-block mt-1 rounded-full px-3 py-1 text-xs font-medium ${
                          quarter.status === "paid" ? "bg-chart-3/10 text-chart-3" : "bg-accent/10 text-accent"
                        }`}
                      >
                        {quarter.status === "paid" ? "Paid" : "Upcoming"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Deductions Tab */}
          <TabsContent value="deductions" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Tax Deductions</h2>
                <p className="text-sm text-muted-foreground">Track your deductible expenses</p>
              </div>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="size-4" />
                    Add Deduction
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add Tax Deduction</DialogTitle>
                  </DialogHeader>
                  <AddDeductionForm
                    onAdd={(deduction) => {
                      setDeductions([{ id: Date.now(), ...deduction }, ...deductions])
                      setIsAddDialogOpen(false)
                    }}
                  />
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-4">
              {deductions.length === 0 ? (
                <Card className="p-12">
                  <div className="text-center">
                    <Receipt className="mx-auto size-12 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-semibold text-foreground">No deductions tracked</h3>
                    <p className="mt-2 text-sm text-muted-foreground">Add your first deduction to start tracking</p>
                  </div>
                </Card>
              ) : (
                deductions.map((deduction) => (
                  <Card key={deduction.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex size-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                          <Receipt className="size-5" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{deduction.name}</p>
                          <p className="text-sm text-muted-foreground">{deduction.category}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-foreground">${deduction.amount.toFixed(2)}</p>
                        <p className="text-sm text-muted-foreground">{deduction.quarter}</p>
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          {/* Quarterly Taxes Tab */}
          <TabsContent value="quarterly" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Quarterly Tax Payments</h2>
                <p className="text-sm text-muted-foreground">Manage your estimated quarterly tax payments</p>
              </div>
              <Select value={selectedQuarter} onValueChange={setSelectedQuarter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {quarters.map((q) => (
                    <SelectItem key={q.id} value={q.id}>
                      {q.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="p-6">
                <h3 className="mb-4 text-lg font-semibold text-foreground">Payment Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Quarter</span>
                    <span className="font-semibold text-foreground">
                      {quarters.find((q) => q.id === selectedQuarter)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Due Date</span>
                    <span className="font-semibold text-foreground">
                      {quarters.find((q) => q.id === selectedQuarter)?.dueDate}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-3">
                    <span className="text-sm text-muted-foreground">Estimated Payment</span>
                    <span className="text-xl font-bold text-destructive">${(estimatedTax / 4).toFixed(2)}</span>
                  </div>
                </div>
                <Button className="mt-6 w-full">Make Payment</Button>
              </Card>

              <Card className="p-6">
                <h3 className="mb-4 text-lg font-semibold text-foreground">Payment History</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-lg border border-border p-3">
                    <div>
                      <p className="font-medium text-foreground">Q4 2024 Payment</p>
                      <p className="text-sm text-muted-foreground">Paid on Jan 10, 2025</p>
                    </div>
                    <span className="font-semibold text-foreground">$1,406.25</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-border p-3">
                    <div>
                      <p className="font-medium text-foreground">Q3 2024 Payment</p>
                      <p className="text-sm text-muted-foreground">Paid on Sep 12, 2024</p>
                    </div>
                    <span className="font-semibold text-foreground">$1,325.00</span>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardShell>
  )
}

function AddDeductionForm({ onAdd }: { onAdd: (deduction: any) => void }) {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    category: "",
    date: new Date().toISOString().split("T")[0],
    quarter: "Q1",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onAdd({
      ...formData,
      amount: Number.parseFloat(formData.amount),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Description</Label>
        <Input
          id="name"
          placeholder="e.g., Home Office Equipment"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="amount">Amount</Label>
        <Input
          id="amount"
          type="number"
          step="0.01"
          placeholder="0.00"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Business Expense">Business Expense</SelectItem>
            <SelectItem value="Home Office">Home Office</SelectItem>
            <SelectItem value="Meals & Entertainment">Meals & Entertainment</SelectItem>
            <SelectItem value="Travel">Travel</SelectItem>
            <SelectItem value="Education">Education</SelectItem>
            <SelectItem value="Healthcare">Healthcare</SelectItem>
            <SelectItem value="Charitable Donations">Charitable Donations</SelectItem>
            <SelectItem value="Other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="quarter">Quarter</Label>
        <Select value={formData.quarter} onValueChange={(value) => setFormData({ ...formData, quarter: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Q1">Q1 2025</SelectItem>
            <SelectItem value="Q2">Q2 2025</SelectItem>
            <SelectItem value="Q3">Q3 2025</SelectItem>
            <SelectItem value="Q4">Q4 2024</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="date">Date</Label>
        <Input
          id="date"
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          required
        />
      </div>

      <Button type="submit" className="w-full">
        Add Deduction
      </Button>
    </form>
  )
}

"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download, FileText, TrendingUp, TrendingDown, DollarSign, AlertCircle } from "lucide-react"
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts"

const monthlyData = [
  { month: "Jul", income: 5200, expenses: 3100, savings: 2100 },
  { month: "Aug", income: 5420, expenses: 3400, savings: 2020 },
  { month: "Sep", income: 5100, expenses: 2900, savings: 2200 },
  { month: "Oct", income: 5800, expenses: 3500, savings: 2300 },
  { month: "Nov", income: 5300, expenses: 3200, savings: 2100 },
  { month: "Dec", income: 5420, expenses: 3240, savings: 2180 },
]

const categoryData = [
  { name: "Housing", value: 1500, color: "hsl(var(--chart-1))" },
  { name: "Food", value: 650, color: "hsl(var(--chart-2))" },
  { name: "Transportation", value: 420, color: "hsl(var(--chart-3))" },
  { name: "Utilities", value: 280, color: "hsl(var(--chart-4))" },
  { name: "Entertainment", value: 390, color: "hsl(var(--chart-5))" },
]

const savingsData = [
  { month: "Jul", amount: 2100 },
  { month: "Aug", amount: 4120 },
  { month: "Sep", amount: 6320 },
  { month: "Oct", amount: 8620 },
  { month: "Nov", amount: 10720 },
  { month: "Dec", amount: 12900 },
]

export default function ReportsPage() {
  const [timeRange, setTimeRange] = useState("6months")

  const totalIncome = monthlyData.reduce((sum, d) => sum + d.income, 0)
  const totalExpenses = monthlyData.reduce((sum, d) => sum + d.expenses, 0)
  const totalSavings = monthlyData.reduce((sum, d) => sum + d.savings, 0)
  const savingsRate = (totalSavings / totalIncome) * 100

  const exportToCSV = (reportType: string) => {
    console.log(`[v0] Exporting ${reportType} to CSV`)
    // Export functionality would be implemented here
  }

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
            <p className="text-muted-foreground">Comprehensive financial insights and data export</p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1month">Last Month</SelectItem>
                <SelectItem value="3months">Last 3 Months</SelectItem>
                <SelectItem value="6months">Last 6 Months</SelectItem>
                <SelectItem value="1year">Last Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Card className="border-amber-500/50 bg-amber-500/5 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="size-5 shrink-0 text-amber-500" />
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium text-foreground">Report Disclaimer</p>
              <p className="text-sm text-muted-foreground">
                These reports are generated from your inputted data and are for informational purposes only. They do not
                constitute financial advice. Always verify figures before making financial decisions.
              </p>
            </div>
          </div>
        </Card>

        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Income</p>
                <h3 className="mt-2 text-2xl font-bold text-chart-3">${totalIncome.toLocaleString()}</h3>
              </div>
              <div className="flex size-12 items-center justify-center rounded-lg bg-chart-3/10 text-chart-3">
                <TrendingUp className="size-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Expenses</p>
                <h3 className="mt-2 text-2xl font-bold text-foreground">${totalExpenses.toLocaleString()}</h3>
              </div>
              <div className="flex size-12 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                <TrendingDown className="size-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Savings</p>
                <h3 className="mt-2 text-2xl font-bold text-accent">${totalSavings.toLocaleString()}</h3>
              </div>
              <div className="flex size-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <DollarSign className="size-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Savings Rate</p>
                <h3 className="mt-2 text-2xl font-bold text-foreground">{savingsRate.toFixed(1)}%</h3>
              </div>
              <div className="flex size-12 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <TrendingUp className="size-6" />
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="income">Income Analysis</TabsTrigger>
            <TabsTrigger value="expenses">Expense Breakdown</TabsTrigger>
            <TabsTrigger value="export">Export Data</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Income vs Expenses */}
              <Card className="p-6">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-foreground">Income vs Expenses</h3>
                  <p className="text-sm text-muted-foreground">Monthly comparison over time</p>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData}>
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "var(--radius)",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="income" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} name="Income" />
                    <Bar dataKey="expenses" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} name="Expenses" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              {/* Savings Growth */}
              <Card className="p-6">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-foreground">Savings Growth</h3>
                  <p className="text-sm text-muted-foreground">Cumulative savings over time</p>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={savingsData}>
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "var(--radius)",
                      }}
                    />
                    <Line type="monotone" dataKey="amount" stroke="hsl(var(--accent))" strokeWidth={2} name="Savings" />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Expense Breakdown by Category */}
            <Card className="p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-foreground">Expense Distribution</h3>
                <p className="text-sm text-muted-foreground">Breakdown by category</p>
              </div>
              <div className="flex flex-col items-center gap-6 lg:flex-row">
                <div className="flex-1">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100}>
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "var(--radius)",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex-1 space-y-3">
                  {categoryData.map((category) => (
                    <div key={category.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="size-3 rounded-full" style={{ backgroundColor: category.color }} />
                        <span className="text-sm font-medium text-foreground">{category.name}</span>
                      </div>
                      <span className="text-sm font-semibold text-foreground">${category.value.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Income Analysis Tab */}
          <TabsContent value="income" className="space-y-6">
            <Card className="p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-foreground">Monthly Income Trend</h3>
                <p className="text-sm text-muted-foreground">Track your income growth over time</p>
              </div>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={monthlyData}>
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                    }}
                  />
                  <Line type="monotone" dataKey="income" stroke="hsl(var(--chart-3))" strokeWidth={3} name="Income" />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="p-6">
                <h3 className="mb-4 text-lg font-semibold text-foreground">Income Sources</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Salary</span>
                    <span className="font-semibold text-foreground">$5,000</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Freelance</span>
                    <span className="font-semibold text-foreground">$350</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Investment</span>
                    <span className="font-semibold text-foreground">$70</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="mb-4 text-lg font-semibold text-foreground">Income Statistics</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Average Monthly</span>
                    <span className="font-semibold text-foreground">$5,373</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Highest Month</span>
                    <span className="font-semibold text-chart-3">$5,800</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Lowest Month</span>
                    <span className="font-semibold text-foreground">$5,100</span>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Expense Analysis Tab */}
          <TabsContent value="expenses" className="space-y-6">
            <Card className="p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-foreground">Monthly Expense Trend</h3>
                <p className="text-sm text-muted-foreground">Monitor your spending patterns</p>
              </div>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={monthlyData}>
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                    }}
                  />
                  <Bar dataKey="expenses" fill="hsl(var(--destructive))" radius={[8, 8, 0, 0]} name="Expenses" />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">Top Expense Categories</h3>
              <div className="space-y-4">
                {categoryData.map((category, index) => {
                  const total = categoryData.reduce((sum, c) => sum + c.value, 0)
                  const percentage = (category.value / total) * 100

                  return (
                    <div key={category.name} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-foreground">{category.name}</span>
                        <span className="text-muted-foreground">
                          ${category.value.toFixed(2)} ({percentage.toFixed(1)}%)
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full transition-all"
                          style={{
                            width: `${percentage}%`,
                            backgroundColor: category.color,
                          }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </Card>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export" className="space-y-6">
            <Card className="p-6">
              <h3 className="mb-6 text-lg font-semibold text-foreground">Export Your Financial Data</h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <ExportCard
                  title="Transactions Report"
                  description="Export all income and expense transactions"
                  onExport={() => exportToCSV("transactions")}
                />
                <ExportCard
                  title="Debt Summary"
                  description="Export current debt balances and payment history"
                  onExport={() => exportToCSV("debt")}
                />
                <ExportCard
                  title="Tax Deductions"
                  description="Export all tracked tax-deductible expenses"
                  onExport={() => exportToCSV("tax-deductions")}
                />
                <ExportCard
                  title="Monthly Summary"
                  description="Export monthly income, expenses, and savings"
                  onExport={() => exportToCSV("monthly-summary")}
                />
                <ExportCard
                  title="Category Breakdown"
                  description="Export spending by category"
                  onExport={() => exportToCSV("categories")}
                />
                <ExportCard
                  title="Full Financial Report"
                  description="Export comprehensive report with all data"
                  onExport={() => exportToCSV("full-report")}
                />
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <FileText className="size-8 text-accent" />
                <div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">Export Information</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• All exports are generated in CSV format for easy import into spreadsheet applications</li>
                    <li>• Data includes all records within your selected time range</li>
                    <li>• Exports are processed instantly and downloaded to your device</li>
                    <li>• Your data remains private and is never shared with third parties</li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardShell>
  )
}

function ExportCard({
  title,
  description,
  onExport,
}: {
  title: string
  description: string
  onExport: () => void
}) {
  return (
    <Card className="p-4">
      <div className="mb-4">
        <h4 className="font-semibold text-foreground">{title}</h4>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <Button variant="outline" className="w-full gap-2 bg-transparent" onClick={onExport}>
        <Download className="size-4" />
        Export CSV
      </Button>
    </Card>
  )
}

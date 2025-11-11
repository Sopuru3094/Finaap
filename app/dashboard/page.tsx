import { Card } from "@/components/ui/card"
import { DashboardShell } from "@/components/dashboard-shell"
import { StatCard } from "@/components/stat-card"
import { RecentTransactions } from "@/components/recent-transactions"
import { SpendingChart } from "@/components/spending-chart"
import { ArrowDown, CreditCard, DollarSign, TrendingUp, AlertCircle, Gift, Users, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  return (
    <DashboardShell>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Your financial overview at a glance</p>
        </div>

        <Card className="border-amber-500/50 bg-amber-500/5 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="size-5 shrink-0 text-amber-500" />
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium text-foreground">Financial Management Tool</p>
              <p className="text-sm text-muted-foreground">
                The insights and calculations shown are for informational purposes only and do not constitute financial
                advice. For personalized financial guidance, please consult with a qualified financial adviser.
              </p>
            </div>
          </div>
        </Card>

        <Card className="border-accent/50 bg-gradient-to-br from-accent/10 to-accent/5 p-6">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent/20">
              <Gift className="size-6 text-accent" />
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Refer Friends, Earn Rewards!</h3>
                <p className="text-sm text-muted-foreground">
                  Earn £5 for every 10 friends who sign up using your referral code
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2">
                  <code className="text-sm font-semibold text-foreground">FINAAP-USER123</code>
                  <Button size="sm" variant="ghost" className="size-8 p-0">
                    <Copy className="size-4" />
                  </Button>
                </div>

                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Users className="size-4 text-muted-foreground" />
                    <span className="text-foreground">
                      <span className="font-semibold">8</span> / 10 referrals
                    </span>
                  </div>
                  <div className="text-muted-foreground">
                    Next reward: <span className="font-semibold text-accent">£5.00</span>
                  </div>
                </div>
              </div>

              <Button variant="outline" size="sm" className="bg-background" asChild>
                <a href="/dashboard/referrals">View Details</a>
              </Button>
            </div>
          </div>
        </Card>

        {/* Stat Cards Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Net Worth"
            value="$24,580"
            change="+12.5%"
            trend="up"
            icon={<DollarSign className="size-5" />}
          />
          <StatCard
            title="Monthly Income"
            value="$5,420"
            change="+8.2%"
            trend="up"
            icon={<TrendingUp className="size-5" />}
          />
          <StatCard
            title="Monthly Expenses"
            value="$3,240"
            change="-4.1%"
            trend="down"
            icon={<ArrowDown className="size-5" />}
          />
          <StatCard
            title="Total Debt"
            value="$12,450"
            change="-6.3%"
            trend="down"
            icon={<CreditCard className="size-5" />}
          />
        </div>

        {/* Charts and Details Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Spending Chart */}
          <Card className="p-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground">Spending Trend</h3>
              <p className="text-sm text-muted-foreground">Last 6 months overview</p>
            </div>
            <SpendingChart />
          </Card>

          {/* Recent Transactions */}
          <Card className="p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Recent Transactions</h3>
                <p className="text-sm text-muted-foreground">Your latest activity</p>
              </div>
            </div>
            <RecentTransactions />
          </Card>
        </div>

        {/* Budget Overview */}
        <Card className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-foreground">Budget Overview</h3>
            <p className="text-sm text-muted-foreground">Monthly budget tracking</p>
          </div>
          <div className="space-y-4">
            <BudgetItem category="Housing" spent={1200} budget={1500} />
            <BudgetItem category="Food & Dining" spent={520} budget={600} />
            <BudgetItem category="Transportation" spent={380} budget={400} />
            <BudgetItem category="Entertainment" spent={240} budget={300} />
          </div>
        </Card>
      </div>
    </DashboardShell>
  )
}

function BudgetItem({ category, spent, budget }: { category: string; spent: number; budget: number }) {
  const percentage = (spent / budget) * 100
  const isOverBudget = percentage > 100

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-foreground">{category}</span>
        <span className="text-muted-foreground">
          ${spent.toLocaleString()} / ${budget.toLocaleString()}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full transition-all ${
            isOverBudget ? "bg-destructive" : percentage > 80 ? "bg-chart-4" : "bg-accent"
          }`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  )
}

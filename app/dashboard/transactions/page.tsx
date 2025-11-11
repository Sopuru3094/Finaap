"use client"

import type React from "react"
import { ExpenseClassifierDemo } from "@/components/expense-classifier-demo"
import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ArrowDown, ArrowUp, Filter, Plus, Search } from "lucide-react"

const mockTransactions = [
  { id: 1, name: "Salary Deposit", amount: 5420.0, category: "Income", type: "income", date: "2025-01-10" },
  { id: 2, name: "Rent Payment", amount: -1500.0, category: "Housing", type: "expense", date: "2025-01-09" },
  { id: 3, name: "Grocery Store", amount: -185.32, category: "Food", type: "expense", date: "2025-01-08" },
  { id: 4, name: "Freelance Project", amount: 850.0, category: "Income", type: "income", date: "2025-01-07" },
  { id: 5, name: "Electric Bill", amount: -120.0, category: "Utilities", type: "expense", date: "2025-01-06" },
  { id: 6, name: "Gas Station", amount: -45.0, category: "Transportation", type: "expense", date: "2025-01-05" },
  { id: 7, name: "Restaurant", amount: -68.5, category: "Food", type: "expense", date: "2025-01-04" },
  { id: 8, name: "Investment Return", amount: 320.0, category: "Income", type: "income", date: "2025-01-03" },
]

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState(mockTransactions)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = transaction.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterType === "all" || transaction.type === filterType
    return matchesSearch && matchesFilter
  })

  const totalIncome = transactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0)

  const totalExpenses = transactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + Math.abs(t.amount), 0)

  const netBalance = totalIncome - totalExpenses

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Transactions</h1>
            <p className="text-muted-foreground">Track and manage your income and expenses</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="size-4" />
                Add Transaction
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Transaction</DialogTitle>
              </DialogHeader>
              <AddTransactionForm
                onAdd={(transaction) => {
                  setTransactions([{ id: Date.now(), ...transaction }, ...transactions])
                  setIsAddDialogOpen(false)
                }}
              />
            </DialogContent>
          </Dialog>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Income</p>
                <h3 className="mt-2 text-2xl font-bold text-chart-3">+${totalIncome.toFixed(2)}</h3>
              </div>
              <div className="flex size-12 items-center justify-center rounded-lg bg-chart-3/10 text-chart-3">
                <ArrowUp className="size-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Expenses</p>
                <h3 className="mt-2 text-2xl font-bold text-destructive">-${totalExpenses.toFixed(2)}</h3>
              </div>
              <div className="flex size-12 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                <ArrowDown className="size-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Net Balance</p>
                <h3 className={`mt-2 text-2xl font-bold ${netBalance >= 0 ? "text-chart-3" : "text-destructive"}`}>
                  {netBalance >= 0 ? "+" : ""}${netBalance.toFixed(2)}
                </h3>
              </div>
              <div className="flex size-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <ArrowUp className="size-6" />
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <Filter className="mr-2 size-4" />
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Transactions</SelectItem>
                <SelectItem value="income">Income Only</SelectItem>
                <SelectItem value="expense">Expenses Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        <ExpenseClassifierDemo />

        {/* Transactions List */}
        <Card className="p-6">
          <div className="space-y-4">
            {filteredTransactions.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-muted-foreground">No transactions found</p>
              </div>
            ) : (
              filteredTransactions.map((transaction) => (
                <TransactionItem key={transaction.id} transaction={transaction} />
              ))
            )}
          </div>
        </Card>
      </div>
    </DashboardShell>
  )
}

function TransactionItem({ transaction }: { transaction: any }) {
  return (
    <div className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
      <div className="flex items-center gap-4">
        <div
          className={`flex size-12 items-center justify-center rounded-lg ${
            transaction.type === "income" ? "bg-chart-3/10 text-chart-3" : "bg-muted text-muted-foreground"
          }`}
        >
          {transaction.type === "income" ? <ArrowUp className="size-5" /> : <ArrowDown className="size-5" />}
        </div>
        <div>
          <p className="font-medium text-foreground">{transaction.name}</p>
          <p className="text-sm text-muted-foreground">{transaction.category}</p>
        </div>
      </div>
      <div className="text-right">
        <p className={`text-lg font-semibold ${transaction.type === "income" ? "text-chart-3" : "text-foreground"}`}>
          {transaction.type === "income" ? "+" : ""}${Math.abs(transaction.amount).toFixed(2)}
        </p>
        <p className="text-sm text-muted-foreground">{new Date(transaction.date).toLocaleDateString()}</p>
      </div>
    </div>
  )
}

function AddTransactionForm({ onAdd }: { onAdd: (transaction: any) => void }) {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    category: "",
    type: "expense",
    date: new Date().toISOString().split("T")[0],
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const amount =
      formData.type === "expense" ? -Math.abs(Number.parseFloat(formData.amount)) : Number.parseFloat(formData.amount)
    onAdd({
      ...formData,
      amount,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="type">Type</Label>
        <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="income">Income</SelectItem>
            <SelectItem value="expense">Expense</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="name">Description</Label>
        <Input
          id="name"
          placeholder="e.g., Grocery Store"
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
            {formData.type === "income" ? (
              <>
                <SelectItem value="Income">Salary</SelectItem>
                <SelectItem value="Income">Freelance</SelectItem>
                <SelectItem value="Income">Investment</SelectItem>
                <SelectItem value="Income">Other</SelectItem>
              </>
            ) : (
              <>
                <SelectItem value="Housing">Housing</SelectItem>
                <SelectItem value="Food">Food & Dining</SelectItem>
                <SelectItem value="Transportation">Transportation</SelectItem>
                <SelectItem value="Utilities">Utilities</SelectItem>
                <SelectItem value="Entertainment">Entertainment</SelectItem>
                <SelectItem value="Healthcare">Healthcare</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </>
            )}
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
        Add Transaction
      </Button>
    </form>
  )
}

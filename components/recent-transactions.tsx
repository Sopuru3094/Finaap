import { ArrowDown, ArrowUp } from "lucide-react"

const transactions = [
  { id: 1, name: "Grocery Store", amount: -85.32, category: "Food", date: "Today", type: "expense" },
  { id: 2, name: "Salary Deposit", amount: 2500.0, category: "Income", date: "Yesterday", type: "income" },
  { id: 3, name: "Electric Bill", amount: -120.0, category: "Utilities", date: "2 days ago", type: "expense" },
  { id: 4, name: "Coffee Shop", amount: -5.75, category: "Food", date: "3 days ago", type: "expense" },
  { id: 5, name: "Freelance Payment", amount: 450.0, category: "Income", date: "4 days ago", type: "income" },
]

export function RecentTransactions() {
  return (
    <div className="space-y-4">
      {transactions.map((transaction) => (
        <div key={transaction.id} className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`flex size-10 items-center justify-center rounded-lg ${
                transaction.type === "income" ? "bg-chart-3/10 text-chart-3" : "bg-muted text-muted-foreground"
              }`}
            >
              {transaction.type === "income" ? <ArrowUp className="size-4" /> : <ArrowDown className="size-4" />}
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{transaction.name}</p>
              <p className="text-xs text-muted-foreground">{transaction.category}</p>
            </div>
          </div>
          <div className="text-right">
            <p
              className={`text-sm font-semibold ${transaction.type === "income" ? "text-chart-3" : "text-foreground"}`}
            >
              {transaction.type === "income" ? "+" : ""}${Math.abs(transaction.amount).toFixed(2)}
            </p>
            <p className="text-xs text-muted-foreground">{transaction.date}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

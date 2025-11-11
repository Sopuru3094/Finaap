import type React from "react"
import { Card } from "@/components/ui/card"
import { ArrowDown, ArrowUp } from "lucide-react"

interface StatCardProps {
  title: string
  value: string
  change: string
  trend: "up" | "down"
  icon: React.ReactNode
}

export function StatCard({ title, value, change, trend, icon }: StatCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-foreground">{value}</h3>
          <div className="mt-2 flex items-center gap-1">
            {trend === "up" ? (
              <ArrowUp className="size-4 text-chart-3" />
            ) : (
              <ArrowDown className="size-4 text-chart-3" />
            )}
            <span className="text-sm font-medium text-chart-3">{change}</span>
            <span className="text-xs text-muted-foreground">vs last month</span>
          </div>
        </div>
        <div className="flex size-12 items-center justify-center rounded-lg bg-accent/10 text-accent">{icon}</div>
      </div>
    </Card>
  )
}

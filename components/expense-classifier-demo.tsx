"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Loader2, Sparkles } from "lucide-react"

export function ExpenseClassifierDemo() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [formData, setFormData] = useState({
    amount: "",
    description: "",
    merchant: "",
    date: new Date().toISOString().split("T")[0],
  })

  const handleClassify = async () => {
    setLoading(true)
    setResult(null)

    try {
      const response = await fetch("/api/expenses/classify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: formData.amount,
          description: formData.description,
          merchant: formData.merchant,
          date: formData.date,
        }),
      })

      const data = await response.json()
      setResult(data)
    } catch (error) {
      console.error("[v0] Classification failed:", error)
      setResult({
        success: false,
        error: "Failed to classify expense",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="size-5 text-accent" />
          <h3 className="text-lg font-semibold">AI Expense Classifier</h3>
        </div>
        <p className="mb-6 text-sm text-muted-foreground">
          Test the OpenAI expense classification. Enter transaction details below.
        </p>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="amount">Amount ($)</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              placeholder="49.99"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Input
              id="description"
              placeholder="e.g., Weekly groceries"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="merchant">Merchant (Optional)</Label>
            <Input
              id="merchant"
              placeholder="e.g., Tesco, Amazon"
              value={formData.merchant}
              onChange={(e) => setFormData({ ...formData, merchant: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            />
          </div>

          <Button onClick={handleClassify} disabled={loading || !formData.amount} className="w-full gap-2">
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Classifying with AI...
              </>
            ) : (
              <>
                <Sparkles className="size-4" />
                Classify Expense
              </>
            )}
          </Button>
        </div>
      </Card>

      {result && (
        <Card className="p-6">
          <h4 className="mb-4 font-semibold">Classification Result</h4>
          {result.success ? (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Description</p>
                <p className="font-medium">{result.classification.description}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Category</p>
                <Badge className="mt-1">{result.classification.category}</Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Priority</p>
                <Badge
                  variant={result.classification.priority === "high" ? "destructive" : "secondary"}
                  className="mt-1"
                >
                  {result.classification.priority}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Recurring</p>
                <p className="text-sm">{result.classification.isRecurring ? "Yes" : "No"}</p>
              </div>
              {result.classification.merchant && (
                <div>
                  <p className="text-sm text-muted-foreground">Merchant</p>
                  <p className="text-sm">{result.classification.merchant}</p>
                </div>
              )}
              {result.classification.tags && result.classification.tags.length > 0 && (
                <div>
                  <p className="text-sm text-muted-foreground">Tags</p>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {result.classification.tags.map((tag: string, i: number) => (
                      <Badge key={i} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              {result.classification.notes && (
                <div>
                  <p className="text-sm text-muted-foreground">Notes</p>
                  <p className="text-sm">{result.classification.notes}</p>
                </div>
              )}
            </div>
          ) : (
            <Alert variant="destructive">
              <AlertDescription>{result.error}</AlertDescription>
            </Alert>
          )}
        </Card>
      )}

      <Card className="border-accent/20 bg-accent/5 p-4">
        <h4 className="mb-2 text-sm font-semibold">Zapier Integration</h4>
        <p className="mb-3 text-xs text-muted-foreground">
          Configure Zapier to send expenses to this endpoint when they're added:
        </p>
        <code className="block rounded bg-muted p-2 text-xs">
          POST {typeof window !== "undefined" ? window.location.origin : ""}/api/expenses/webhook
        </code>
        <p className="mt-3 text-xs text-muted-foreground">
          Required fields: amount, userId (optional: description, merchant, date)
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          Add Authorization header with your webhook secret for security (configure in server environment variables)
        </p>
      </Card>
    </div>
  )
}

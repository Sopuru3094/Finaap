"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileText,
  RefreshCw,
  Shield,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const mockCreditScore = {
  experian: 650,
  transunion: 642,
  equifax: 655,
  average: 649,
  trend: "improving",
  lastUpdated: "2025-01-10",
}

const mockCreditReport = {
  personalInfo: {
    name: "John Doe",
    dateOfBirth: "1990-05-15",
    addresses: ["123 Main St, London, UK", "456 Oak Ave, Manchester, UK (Previous)"],
  },
  accounts: [
    {
      id: 1,
      type: "Credit Card",
      creditor: "Visa - Bank A",
      status: "Default",
      balance: 3250.0,
      opened: "2018-06-15",
      defaultDate: "2020-03-15",
      reportingTo: ["Experian", "TransUnion", "Equifax"],
      impact: "high",
    },
    {
      id: 2,
      type: "Personal Loan",
      creditor: "Lender B",
      status: "Default",
      balance: 5800.0,
      opened: "2017-08-22",
      defaultDate: "2019-08-22",
      reportingTo: ["Experian", "TransUnion"],
      impact: "high",
    },
    {
      id: 3,
      type: "Utility",
      creditor: "Electric Company",
      status: "Paid",
      balance: 0.0,
      opened: "2016-01-10",
      closedDate: "2024-12-10",
      reportingTo: [],
      impact: "low",
    },
  ],
  searches: [
    { date: "2024-11-20", type: "Hard", company: "Loan Provider X", impact: "Negative" },
    { date: "2024-10-05", type: "Soft", company: "Credit Monitoring", impact: "None" },
    { date: "2024-08-12", type: "Hard", company: "Credit Card Y", impact: "Negative" },
  ],
  publicRecords: [
    {
      type: "CCJ",
      amount: 1200.0,
      date: "2021-03-15",
      court: "County Court",
      satisfied: false,
    },
  ],
}

export default function CreditReportPage() {
  const [selectedBureau, setSelectedBureau] = useState<"experian" | "transunion" | "equifax">("experian")
  const [disputeDialogOpen, setDisputeDialogOpen] = useState(false)
  const [selectedAccount, setSelectedAccount] = useState<number | null>(null)

  const handleRefresh = async () => {
    console.log("[v0] Refreshing credit report data...")
  }

  const handleDownloadReport = () => {
    console.log("[v0] Downloading full credit report PDF...")
  }

  const handleDispute = async (accountId: number, reason: string) => {
    console.log("[v0] Submitting dispute for account:", accountId, "Reason:", reason)
    setDisputeDialogOpen(false)
  }

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Full Credit Report</h1>
            <p className="text-muted-foreground">View your complete credit file across all bureaus</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 bg-transparent" onClick={handleRefresh}>
              <RefreshCw className="size-4" />
              Refresh
            </Button>
            <Button className="gap-2" onClick={handleDownloadReport}>
              <Download className="size-4" />
              Download PDF
            </Button>
          </div>
        </div>

        {/* Credit Score Overview */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="p-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">Average Score</p>
                {mockCreditScore.trend === "improving" ? (
                  <TrendingUp className="size-4 text-green-500" />
                ) : (
                  <TrendingDown className="size-4 text-red-500" />
                )}
              </div>
              <h3 className="text-3xl font-bold text-foreground">{mockCreditScore.average}</h3>
              <Progress value={(mockCreditScore.average / 1000) * 100} className="h-2" />
              <p className="text-xs text-muted-foreground">Last updated: {mockCreditScore.lastUpdated}</p>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Experian</p>
              <h3 className="text-3xl font-bold text-foreground">{mockCreditScore.experian}</h3>
              <Progress value={(mockCreditScore.experian / 1000) * 100} className="h-2" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">TransUnion</p>
              <h3 className="text-3xl font-bold text-foreground">{mockCreditScore.transunion}</h3>
              <Progress value={(mockCreditScore.transunion / 1000) * 100} className="h-2" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Equifax</p>
              <h3 className="text-3xl font-bold text-foreground">{mockCreditScore.equifax}</h3>
              <Progress value={(mockCreditScore.equifax / 1000) * 100} className="h-2" />
            </div>
          </Card>
        </div>

        {/* Alerts */}
        <Card className="border-amber-500/50 bg-amber-500/5 p-4">
          <div className="flex gap-3">
            <AlertTriangle className="size-5 shrink-0 text-amber-500" />
            <div className="space-y-1">
              <h3 className="font-semibold text-foreground">Credit Score Impact</h3>
              <p className="text-sm text-muted-foreground">
                You have 2 active defaults and 1 unsatisfied CCJ affecting your credit score. Consider setting up
                payment plans to improve your rating.
              </p>
              <p className="mt-2 text-xs text-amber-600">
                <strong>Disclaimer:</strong> This information is provided for awareness only and does not constitute
                financial advice. For personalized debt advice, please contact a qualified debt adviser.
              </p>
            </div>
          </div>
        </Card>

        {/* Tabs for Different Sections */}
        <Tabs defaultValue="accounts" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="accounts">Accounts</TabsTrigger>
            <TabsTrigger value="searches">Credit Searches</TabsTrigger>
            <TabsTrigger value="public">Public Records</TabsTrigger>
            <TabsTrigger value="personal">Personal Info</TabsTrigger>
          </TabsList>

          {/* Accounts Tab */}
          <TabsContent value="accounts" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">Credit Accounts</h2>
              <p className="text-sm text-muted-foreground">{mockCreditReport.accounts.length} total accounts</p>
            </div>

            {mockCreditReport.accounts.map((account) => (
              <Card key={account.id} className="p-6">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-foreground">{account.creditor}</h3>
                      <p className="text-sm text-muted-foreground">{account.type}</p>
                    </div>
                    <Badge
                      variant={account.status === "Default" ? "destructive" : "default"}
                      className={account.status === "Paid" ? "bg-green-500" : ""}
                    >
                      {account.status}
                    </Badge>
                  </div>

                  {/* Details Grid */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-sm text-muted-foreground">Balance</p>
                      <p className="text-lg font-semibold text-foreground">£{account.balance.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Opened</p>
                      <p className="text-lg font-semibold text-foreground">
                        {new Date(account.opened).toLocaleDateString()}
                      </p>
                    </div>
                    {account.defaultDate && (
                      <div>
                        <p className="text-sm text-muted-foreground">Default Date</p>
                        <p className="text-lg font-semibold text-destructive">
                          {new Date(account.defaultDate).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                    {account.closedDate && (
                      <div>
                        <p className="text-sm text-muted-foreground">Closed</p>
                        <p className="text-lg font-semibold text-foreground">
                          {new Date(account.closedDate).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Reporting To */}
                  <div className="rounded-lg border border-border bg-muted/30 p-3">
                    <p className="mb-2 text-sm font-medium text-foreground">Reporting to:</p>
                    <div className="flex flex-wrap gap-2">
                      {account.reportingTo.length > 0 ? (
                        account.reportingTo.map((bureau) => (
                          <Badge key={bureau} variant="outline" className="bg-background">
                            {bureau}
                          </Badge>
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground">Not currently reporting</p>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 border-t border-border pt-4">
                    <Dialog
                      open={disputeDialogOpen && selectedAccount === account.id}
                      onOpenChange={setDisputeDialogOpen}
                    >
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2 bg-transparent"
                          onClick={() => setSelectedAccount(account.id)}
                        >
                          <AlertCircle className="size-4" />
                          Dispute
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Dispute Credit Account</DialogTitle>
                          <DialogDescription>
                            Submit a dispute for this account to the credit bureaus. Provide detailed reasoning for your
                            dispute.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="dispute-reason">Dispute Reason</Label>
                            <Textarea
                              id="dispute-reason"
                              placeholder="Explain why you're disputing this account..."
                              className="mt-2"
                              rows={4}
                            />
                          </div>
                          <Button onClick={() => handleDispute(account.id, "User dispute reason")} className="w-full">
                            Submit Dispute
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                      <FileText className="size-4" />
                      View History
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Credit Searches Tab */}
          <TabsContent value="searches" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">Credit Searches</h2>
              <p className="text-sm text-muted-foreground">{mockCreditReport.searches.length} searches</p>
            </div>

            <Card className="border-accent/50 bg-accent/5 p-4">
              <div className="flex gap-3">
                <Shield className="size-5 shrink-0 text-accent" />
                <div className="space-y-1">
                  <h3 className="font-semibold text-foreground">About Credit Searches</h3>
                  <p className="text-sm text-muted-foreground">
                    Hard searches can impact your credit score and remain visible for 12 months. Soft searches do not
                    affect your score.
                  </p>
                </div>
              </div>
            </Card>

            <div className="space-y-3">
              {mockCreditReport.searches.map((search, index) => (
                <Card key={index} className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground">{search.company}</h3>
                        <Badge variant={search.type === "Hard" ? "destructive" : "secondary"}>{search.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{new Date(search.date).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-foreground">Impact</p>
                      <p
                        className={`text-sm ${search.impact === "Negative" ? "text-destructive" : "text-muted-foreground"}`}
                      >
                        {search.impact}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Public Records Tab */}
          <TabsContent value="public" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">Public Records</h2>
              <p className="text-sm text-muted-foreground">{mockCreditReport.publicRecords.length} records</p>
            </div>

            {mockCreditReport.publicRecords.map((record, index) => (
              <Card key={index} className="border-destructive/50 p-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-foreground">{record.type}</h3>
                      <p className="text-sm text-muted-foreground">{record.court}</p>
                    </div>
                    <Badge variant={record.satisfied ? "default" : "destructive"}>
                      {record.satisfied ? "Satisfied" : "Outstanding"}
                    </Badge>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-sm text-muted-foreground">Amount</p>
                      <p className="text-lg font-semibold text-foreground">£{record.amount.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Date Filed</p>
                      <p className="text-lg font-semibold text-foreground">
                        {new Date(record.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 border-t border-border pt-4">
                    <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                      <CheckCircle2 className="size-4" />
                      Mark as Satisfied
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                      <FileText className="size-4" />
                      Get Certificate
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Personal Info Tab */}
          <TabsContent value="personal" className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">Personal Information</h2>

            <Card className="p-6">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Full Name</p>
                  <p className="text-lg font-semibold text-foreground">{mockCreditReport.personalInfo.name}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Date of Birth</p>
                  <p className="text-lg font-semibold text-foreground">
                    {new Date(mockCreditReport.personalInfo.dateOfBirth).toLocaleDateString()}
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-sm text-muted-foreground">Address History</p>
                  <div className="space-y-2">
                    {mockCreditReport.personalInfo.addresses.map((address, index) => (
                      <div key={index} className="rounded-lg border border-border bg-muted/30 p-3">
                        <p className="text-sm text-foreground">{address}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <Button variant="outline" className="w-full bg-transparent">
                    Update Personal Information
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardShell>
  )
}

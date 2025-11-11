import { DashboardShell } from "@/components/dashboard-shell"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, Mail, ExternalLink, MessageCircle, AlertCircle } from "lucide-react"

const advisers = [
  {
    name: "StepChange",
    description:
      "Free, expert debt advice and solutions. StepChange is the UK's leading debt charity, helping people with debt problems take back control of their finances.",
    phone: "0800 138 1111",
    website: "https://www.stepchange.org",
    email: "Available via online form",
    hours: "Monday-Friday 8am-8pm, Saturday 8am-4pm",
    services: ["Free debt advice", "Debt management plans", "Budget planning", "Online debt advice"],
  },
  {
    name: "Citizens Advice",
    description:
      "Free, confidential, and impartial advice on debt, benefits, housing, legal matters, and more. Citizens Advice helps people resolve their money, legal and other problems.",
    phone: "0800 144 8848",
    website: "https://www.citizensadvice.org.uk",
    email: "Available via local branches",
    hours: "Varies by location - check local bureau",
    services: ["Debt advice", "Benefits guidance", "Housing advice", "Consumer rights", "Legal help"],
  },
  {
    name: "National Debtline",
    description:
      "Free confidential and independent advice on how to deal with debt problems. Part of the Money Advice Trust charity, offering practical self-help and support.",
    phone: "0808 808 4000",
    website: "https://www.nationaldebtline.org",
    email: "Available via webchat and online form",
    hours: "Monday-Friday 9am-8pm, Saturday 9:30am-1pm",
    services: ["Free debt advice", "Self-help guides", "Sample letters", "Fact sheets", "Webchat support"],
  },
]

export default function DebtAdvisersPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Debt Advisers</h1>
          <p className="text-muted-foreground">Free, professional debt advice from trusted UK charities</p>
        </div>

        {/* Important Notice */}
        <Card className="border-accent/50 bg-accent/5 p-6">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-accent/10">
              <AlertCircle className="size-6 text-accent" />
            </div>
            <div className="flex-1 space-y-2">
              <h3 className="text-lg font-semibold text-foreground">Important Information</h3>
              <p className="text-sm text-muted-foreground">
                Finaap is a financial management tool and does not provide financial advice. If you're struggling with
                debt, we strongly recommend speaking with a qualified debt adviser from one of the charities listed
                below. All services are completely free, confidential, and provided by experts who can help you find the
                best solution for your situation.
              </p>
            </div>
          </div>
        </Card>

        {/* Debt Advice Organizations */}
        <div className="space-y-6">
          {advisers.map((adviser) => (
            <Card key={adviser.name} className="p-6">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">{adviser.name}</h2>
                    <p className="mt-2 text-sm text-muted-foreground">{adviser.description}</p>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-3 rounded-lg border border-border bg-muted/30 p-4">
                    <h4 className="font-semibold text-foreground">Contact Details</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="size-4 text-accent" />
                        <span className="font-medium text-foreground">{adviser.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="size-4 text-accent" />
                        <span className="text-muted-foreground">{adviser.email}</span>
                      </div>
                      <div className="flex items-start gap-2 text-sm">
                        <MessageCircle className="mt-0.5 size-4 shrink-0 text-accent" />
                        <span className="text-muted-foreground">{adviser.hours}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 rounded-lg border border-border bg-muted/30 p-4">
                    <h4 className="font-semibold text-foreground">Services Offered</h4>
                    <ul className="space-y-1.5 text-sm">
                      {adviser.services.map((service, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                          <span className="text-muted-foreground">{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button asChild className="gap-2">
                    <a href={adviser.website} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="size-4" />
                      Visit Website
                    </a>
                  </Button>
                  <Button variant="outline" asChild className="gap-2 bg-transparent">
                    <a href={`tel:${adviser.phone.replace(/\s/g, "")}`}>
                      <Phone className="size-4" />
                      Call Now
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Resources */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Why Contact a Debt Adviser?</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">They can help you:</h4>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-chart-3" />
                  <span>Understand all your options for dealing with debt</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-chart-3" />
                  <span>Create a realistic budget and payment plan</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-chart-3" />
                  <span>Negotiate with creditors on your behalf</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-chart-3" />
                  <span>Protect you from harassment or legal action</span>
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">What to prepare:</h4>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>List of all your debts and creditors</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>Details of your income and expenses</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>Recent statements or correspondence</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>Information about your housing and dependents</span>
                </li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </DashboardShell>
  )
}

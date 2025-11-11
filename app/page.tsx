import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, BarChart3, PiggyBank, Receipt, TrendingUp, Shield, Zap } from "lucide-react"
import Image from "next/image"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2a3654] via-[#313d5e] to-[#1f2937]">
      <header className="border-b border-white/10 bg-[#2a3654]/80 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between px-4 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/finaap-logo.png"
              alt="Finaap"
              width={160}
              height={45}
              className="h-12 w-auto object-contain"
              priority
            />
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            <Link href="#features" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
              How It Works
            </Link>
            <Link href="#pricing" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
              Pricing
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="text-white hover:bg-white/10" asChild>
              <Link href="/login">Log in</Link>
            </Button>
            <Button className="bg-[#c4d82e] text-[#2a3654] hover:bg-[#c4d82e]/90 shadow-lg shadow-[#c4d82e]/30" asChild>
              <Link href="/signup">Sign up</Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="container mx-auto px-4 py-20 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#c4d82e]/20 px-4 py-2 text-sm text-white border border-[#c4d82e]/30 backdrop-blur-sm">
            <Zap className="size-4" />
            Smart Financial Management
          </div>
          <h1 className="mb-6 text-balance text-5xl font-bold tracking-tight text-white lg:text-7xl">
            Take Control of Your Financial Future
          </h1>
          <p className="mb-10 text-pretty text-lg text-white/90 lg:text-xl leading-relaxed">
            Track debt, manage expenses, automate taxes, and build lasting financial wellness. The all-in-one platform
            designed to help you achieve financial freedom.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="gap-2 bg-[#c4d82e] text-[#2a3654] hover:bg-[#c4d82e]/90 shadow-xl shadow-[#c4d82e]/30"
              asChild
            >
              <Link href="/signup">
                Get Started Free
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 bg-white/5 backdrop-blur-sm"
              asChild
            >
              <Link href="#features">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-white/10 bg-white/5 backdrop-blur-md py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold text-white lg:text-5xl">
              Everything you need to manage your finances
            </h2>
            <p className="mx-auto max-w-2xl text-pretty text-lg text-white/90 leading-relaxed">
              Powerful tools designed to give you complete visibility and control over your financial life
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-white/80">
              <strong>Important:</strong> Finaap is a financial management tool and does not provide financial advice.
              All calculations and suggestions are for informational purposes only.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<PiggyBank className="size-6" />}
              title="Debt Tracking"
              description="Monitor all your debts in one place with smart payment plans and automated reminders"
            />
            <FeatureCard
              icon={<Receipt className="size-6" />}
              title="Expense Management"
              description="Categorize and track every dollar with intelligent tagging and real-time insights"
            />
            <FeatureCard
              icon={<BarChart3 className="size-6" />}
              title="Tax Automation"
              description="Automatically calculate quarterly taxes and track deductible expenses year-round"
            />
            <FeatureCard
              icon={<TrendingUp className="size-6" />}
              title="Affordability Reports"
              description="Get personalized recommendations based on your income and spending patterns"
            />
            <FeatureCard
              icon={<Shield className="size-6" />}
              title="Credit Monitoring"
              description="Track your credit reports across all bureaus and dispute inaccuracies"
            />
            <FeatureCard
              icon={<BarChart3 className="size-6" />}
              title="Financial Insights"
              description="Visualize your financial health with comprehensive reports and analytics"
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl rounded-2xl bg-gradient-to-br from-[#c4d82e] to-[#b5c628] p-12 text-center shadow-2xl">
          <h2 className="mb-4 text-balance text-3xl font-bold text-[#2a3654] lg:text-4xl">
            Ready to transform your financial life?
          </h2>
          <p className="mb-8 text-pretty text-lg text-[#2a3654]/90 leading-relaxed">
            Join thousands of users who have taken control of their finances with Finaap
          </p>
          <Button size="lg" className="gap-2 bg-[#2a3654] text-white hover:bg-[#2a3654]/90 shadow-lg" asChild>
            <Link href="/signup">
              Start Your Free Trial
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#2a3654]/60 backdrop-blur-md py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/finaap-logo.png"
                alt="Finaap"
                width={140}
                height={40}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-white/80">© 2025 Finaap. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex flex-col gap-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6 shadow-lg transition-all hover:shadow-xl hover:bg-white/15 hover:border-[#c4d82e]/30">
      <div className="flex size-12 items-center justify-center rounded-lg bg-[#c4d82e]/20 text-[#c4d82e] border border-[#c4d82e]/30">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="text-white/80 leading-relaxed">{description}</p>
    </div>
  )
}

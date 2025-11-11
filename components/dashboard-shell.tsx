import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  BarChart3,
  CreditCard,
  FileText,
  Home,
  Menu,
  Receipt,
  Settings,
  Shield,
  FileCheck,
  HeartHandshake,
} from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import Image from "next/image"

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card">
        <div className="flex items-center justify-between px-4 py-4 lg:px-8">
          <div className="flex items-center gap-4">
            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0">
                <MobileNav />
              </SheetContent>
            </Sheet>

            {/* Logo */}
            <Link href="/dashboard" className="flex items-center">
              <Image
                src="/images/finaap-logo.png"
                alt="Finaap"
                width={110}
                height={32}
                className="h-8 w-auto object-contain"
              />
            </Link>
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/dashboard/settings">
                <Settings className="size-5" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:block lg:w-64 border-r border-border bg-card">
          <nav className="sticky top-[73px] space-y-1 p-4">
            <NavItem href="/dashboard" icon={<Home className="size-5" />} label="Dashboard" />
            <NavItem href="/dashboard/transactions" icon={<Receipt className="size-5" />} label="Transactions" />
            <NavItem href="/dashboard/debt" icon={<CreditCard className="size-5" />} label="Debt Tracker" />
            <NavItem href="/dashboard/credit-reporting" icon={<Shield className="size-5" />} label="Credit Reporting" />
            <NavItem
              href="/dashboard/credit-report"
              icon={<FileCheck className="size-5" />}
              label="Full Credit Report"
            />
            <NavItem href="/dashboard/taxes" icon={<FileText className="size-5" />} label="Tax Automation" />
            <NavItem href="/dashboard/reports" icon={<BarChart3 className="size-5" />} label="Reports" />
            <NavItem
              href="/dashboard/debt-advisers"
              icon={<HeartHandshake className="size-5" />}
              label="Debt Advisers"
            />
            <NavItem href="/dashboard/settings" icon={<Settings className="size-5" />} label="Settings" />
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  )
}

function NavItem({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
    >
      {icon}
      {label}
    </Link>
  )
}

function MobileNav() {
  return (
    <nav className="space-y-1 p-4">
      <div className="mb-6 flex items-center px-3">
        <Image
          src="/images/finaap-logo.png"
          alt="Finaap"
          width={110}
          height={32}
          className="h-8 w-auto object-contain"
        />
      </div>
      <NavItem href="/dashboard" icon={<Home className="size-5" />} label="Dashboard" />
      <NavItem href="/dashboard/transactions" icon={<Receipt className="size-5" />} label="Transactions" />
      <NavItem href="/dashboard/debt" icon={<CreditCard className="size-5" />} label="Debt Tracker" />
      <NavItem href="/dashboard/credit-reporting" icon={<Shield className="size-5" />} label="Credit Reporting" />
      <NavItem href="/dashboard/credit-report" icon={<FileCheck className="size-5" />} label="Full Credit Report" />
      <NavItem href="/dashboard/taxes" icon={<FileText className="size-5" />} label="Tax Automation" />
      <NavItem href="/dashboard/reports" icon={<BarChart3 className="size-5" />} label="Reports" />
      <NavItem href="/dashboard/debt-advisers" icon={<HeartHandshake className="size-5" />} label="Debt Advisers" />
      <NavItem href="/dashboard/settings" icon={<Settings className="size-5" />} label="Settings" />
    </nav>
  )
}

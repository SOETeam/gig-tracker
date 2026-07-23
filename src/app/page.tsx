'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  DollarSign,
  Receipt,
  TrendingUp,
  BarChart3,
  Shield,
  Smartphone,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    icon: DollarSign,
    title: 'Multi-Platform Income',
    description: 'Track earnings from Uber, DoorDash, Upwork, Fiverr, and more — all in one place.',
  },
  {
    icon: Receipt,
    title: 'Smart Expense Tracking',
    description: 'Categorize expenses by Schedule C lines for easy tax filing. Track what\'s deductible.',
  },
  {
    icon: BarChart3,
    title: 'Visual Dashboard',
    description: 'See your income vs expenses, net profit, and tax estimates at a glance.',
  },
  {
    icon: TrendingUp,
    title: 'Tax Estimates',
    description: 'Real-time self-employment tax calculations so you\'re never surprised at tax time.',
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Your financial data stays yours. Bank-level encryption, no selling of data.',
  },
  {
    icon: Smartphone,
    title: 'Works Everywhere',
    description: 'Desktop, tablet, or phone — log income and expenses from anywhere.',
  },
]

const steps = [
  'Create your free account',
  'Add your gig platforms',
  'Log income & expenses as you go',
  'See your tax estimate update in real-time',
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Free for early users
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Track every dollar from{' '}
              <span className="text-primary">every gig</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              The all-in-one financial tracker built for gig workers. Track income across
              platforms, log expenses, and know exactly what you owe in taxes — before tax day.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/dashboard">
                <Button size="lg" className="text-base px-8 w-full sm:w-auto">
                  Get Started Free
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="text-base px-8 w-full sm:w-auto">
                  View Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 sm:py-28 border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything gig workers need
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Built by freelancers, for freelancers. No spreadsheets, no guesswork.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-border/50 hover:border-primary/30 transition-colors">
                <CardContent className="p-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-28 border-t border-border bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Get started in minutes
            </h2>
          </div>
          <div className="space-y-4">
            {steps.map((step, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">
                  {i + 1}
                </div>
                <p className="text-sm sm:text-base font-medium">{step}</p>
                <CheckCircle2 className="w-5 h-5 text-emerald-500 ml-auto shrink-0" />
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/dashboard">
              <Button size="lg" className="text-base px-8">
                Start Tracking Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
              <DollarSign className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
            <span className="font-semibold">GigTracker</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 GigTracker. Built for the gig economy.
          </p>
        </div>
      </footer>
    </div>
  )
}

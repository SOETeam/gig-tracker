'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useAppStore } from '@/store/useAppStore'
import { Calculator, Calendar, DollarSign, AlertTriangle } from 'lucide-react'

export default function TaxesPage() {
  const { incomeEntries, expenseEntries } = useAppStore()

  const totalIncome = incomeEntries.reduce((sum, e) => sum + e.amount, 0)
  const totalExpenses = expenseEntries.reduce((sum, e) => sum + e.amount, 0)
  const netIncome = totalIncome - totalExpenses

  // Self-employment tax estimate (15.3%)
  const seTax = netIncome > 0 ? netIncome * 0.153 : 0
  // Federal income tax estimate (rough 12% bracket average)
  const federalTax = netIncome > 0 ? Math.max(0, (netIncome - 15700) * 0.12) : 0
  const totalEstimate = seTax + federalTax
  const quarterlyPayment = totalEstimate / 4
  const monthlySetAside = totalEstimate / 12

  const quarters = [
    { q: 1, period: 'Jan – Mar', due: 'Apr 15, 2026', status: 'paid' },
    { q: 2, period: 'Apr – May', due: 'Jun 15, 2026', status: 'paid' },
    { q: 3, period: 'Jun – Aug', due: 'Sep 15, 2026', status: 'current' },
    { q: 4, period: 'Sep – Dec', due: 'Jan 15, 2027', status: 'upcoming' },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Tax Estimates</h1>
          <p className="text-muted-foreground text-sm">Self-employment tax calculations and quarterly estimates</p>
        </div>

        {/* Tax Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Net Income</CardTitle>
              <DollarSign className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${netIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
              <p className="text-xs text-muted-foreground mt-1">After expenses</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">SE Tax (15.3%)</CardTitle>
              <Calculator className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">${seTax.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
              <p className="text-xs text-muted-foreground mt-1">Social Security + Medicare</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Estimate</CardTitle>
              <AlertTriangle className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-rose-600 dark:text-rose-400">${totalEstimate.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
              <p className="text-xs text-muted-foreground mt-1">SE + Federal income tax</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Set Aside/Month</CardTitle>
              <Calendar className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${monthlySetAside.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
              <p className="text-xs text-muted-foreground mt-1">Recommended monthly savings</p>
            </CardContent>
          </Card>
        </div>

        {/* Quarterly Estimates */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quarterly Estimated Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {quarters.map((q) => (
                <div key={q.q} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">Q{q.q}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Q{q.q} — {q.period}</p>
                      <p className="text-xs text-muted-foreground">Due: {q.due}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">${quarterlyPayment.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                    <Badge
                      variant={q.status === 'paid' ? 'default' : q.status === 'current' ? 'destructive' : 'secondary'}
                      className="text-[10px] mt-1"
                    >
                      {q.status === 'paid' ? 'Paid' : q.status === 'current' ? 'Due Now' : 'Upcoming'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Disclaimer */}
        <Card className="border-amber-200 dark:border-amber-800">
          <CardContent className="p-4">
            <div className="flex gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-1">Disclaimer</p>
                <p>
                  These are rough estimates based on 2026 tax rates. Actual tax liability may vary based on
                  your filing status, deductions, credits, and other income. Consult a tax professional for
                  accurate calculations.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DollarSign, TrendingDown, TrendingUp, Calculator } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'

export function SummaryCards() {
  const { incomeEntries, expenseEntries } = useAppStore()

  const totalIncome = incomeEntries.reduce((sum, e) => sum + e.amount, 0)
  const totalExpenses = expenseEntries.reduce((sum, e) => sum + e.amount, 0)
  const netProfit = totalIncome - totalExpenses
  // Rough SE tax estimate: 15.3% of net profit
  const taxEstimate = netProfit > 0 ? netProfit * 0.153 : 0

  const cards = [
    {
      title: 'Total Income',
      value: totalIncome,
      icon: DollarSign,
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-50 dark:bg-emerald-950/30',
      change: '+12.5%',
      positive: true,
    },
    {
      title: 'Total Expenses',
      value: totalExpenses,
      icon: TrendingDown,
      color: 'text-rose-600 dark:text-rose-400',
      bg: 'bg-rose-50 dark:bg-rose-950/30',
      change: '+3.2%',
      positive: false,
    },
    {
      title: 'Net Profit',
      value: netProfit,
      icon: TrendingUp,
      color: netProfit >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-rose-600 dark:text-rose-400',
      bg: netProfit >= 0 ? 'bg-blue-50 dark:bg-blue-950/30' : 'bg-rose-50 dark:bg-rose-950/30',
      change: netProfit >= 0 ? '+' : '',
      positive: netProfit >= 0,
    },
    {
      title: 'Tax Estimate',
      value: taxEstimate,
      icon: Calculator,
      color: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-950/30',
      change: '~15.3% SE',
      positive: false,
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <Card key={card.title} className="overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <div className={`p-2 rounded-lg ${card.bg}`}>
              <card.icon className={`w-4 h-4 ${card.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${card.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <p className={`text-xs mt-1 ${card.positive ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted-foreground'}`}>
              {card.change}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

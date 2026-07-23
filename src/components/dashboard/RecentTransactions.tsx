'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useAppStore } from '@/store/useAppStore'
import { PLATFORMS } from '@/lib/constants'
import { format, parseISO } from 'date-fns'
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react'

export function RecentTransactions() {
  const { incomeEntries, expenseEntries } = useAppStore()

  // Merge and sort by date
  const allTransactions = [
    ...incomeEntries.map((e) => ({
      id: `inc-${e.id}`,
      type: 'income' as const,
      amount: e.amount,
      date: e.date,
      notes: e.notes,
      category: PLATFORMS.find((p) => p.id === e.platformId)?.name || 'Other',
      platformIcon: PLATFORMS.find((p) => p.id === e.platformId)?.icon || '📋',
    })),
    ...expenseEntries.map((e) => ({
      id: `exp-${e.id}`,
      type: 'expense' as const,
      amount: e.amount,
      date: e.date,
      notes: e.notes,
      category: e.category,
      platformIcon: '💸',
    })),
  ]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 8)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {allTransactions.map((tx) => (
            <div key={tx.id} className="flex items-center gap-3 px-6 py-3 hover:bg-muted/50 transition-colors">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                tx.type === 'income'
                  ? 'bg-emerald-50 dark:bg-emerald-950/30'
                  : 'bg-rose-50 dark:bg-rose-950/30'
              }`}>
                {tx.platformIcon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{tx.category}</p>
                <p className="text-xs text-muted-foreground truncate">{tx.notes}</p>
              </div>
              <div className="text-right">
                <p className={`text-sm font-semibold ${
                  tx.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                }`}>
                  {tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {format(parseISO(tx.date), 'MMM d')}
                </p>
              </div>
            </div>
          ))}
        </div>
        {allTransactions.length === 0 && (
          <div className="px-6 py-8 text-center text-muted-foreground text-sm">
            No transactions yet. Add your first income or expense!
          </div>
        )}
      </CardContent>
    </Card>
  )
}

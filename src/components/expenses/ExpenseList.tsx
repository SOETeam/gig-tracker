'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useAppStore } from '@/store/useAppStore'
import { EXPENSE_CATEGORIES } from '@/lib/constants'
import { format, parseISO } from 'date-fns'
import { Trash2, Receipt } from 'lucide-react'

export function ExpenseList() {
  const { expenseEntries, deleteExpenseEntry } = useAppStore()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Recent Expenses</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {expenseEntries.map((entry) => {
            const cat = EXPENSE_CATEGORIES.find((c) => c.id === entry.category)
            return (
              <div key={entry.id} className="flex items-center gap-3 px-4 sm:px-6 py-3 hover:bg-muted/50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-rose-50 dark:bg-rose-950/30 flex items-center justify-center text-lg shrink-0">
                  {cat?.icon || '📋'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium truncate">{cat?.name || entry.category}</p>
                    {entry.taxDeductible && (
                      <Badge variant="outline" className="text-[10px] text-emerald-600 border-emerald-200 dark:border-emerald-800 hidden sm:inline-flex">
                        Deductible
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{entry.notes || 'No notes'}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">
                    -${entry.amount.toFixed(2)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {format(parseISO(entry.date), 'MMM d, yyyy')}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 shrink-0 opacity-50 hover:opacity-100"
                  onClick={() => deleteExpenseEntry(entry.id)}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            )
          })}
        </div>
        {expenseEntries.length === 0 && (
          <div className="px-6 py-8 text-center text-muted-foreground text-sm">
            <Receipt className="w-8 h-8 mx-auto mb-2 opacity-50" />
            No expenses yet. Log your first expense above!
          </div>
        )}
      </CardContent>
    </Card>
  )
}

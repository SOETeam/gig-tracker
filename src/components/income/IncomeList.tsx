'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useAppStore } from '@/store/useAppStore'
import { PLATFORMS } from '@/lib/constants'
import { format, parseISO } from 'date-fns'
import { Trash2, Edit2, DollarSign } from 'lucide-react'

export function IncomeList() {
  const { incomeEntries, deleteIncomeEntry } = useAppStore()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Recent Income</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {incomeEntries.map((entry) => {
            const platform = PLATFORMS.find((p) => p.id === entry.platformId)
            return (
              <div key={entry.id} className="flex items-center gap-3 px-4 sm:px-6 py-3 hover:bg-muted/50 transition-colors">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0"
                  style={{ backgroundColor: `${platform?.color}15` }}
                >
                  {platform?.icon || '📋'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium truncate">{platform?.name || 'Other'}</p>
                    <Badge variant="secondary" className="text-[10px] hidden sm:inline-flex">
                      {entry.category}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{entry.notes || 'No notes'}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                    +${entry.amount.toFixed(2)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {format(parseISO(entry.date), 'MMM d, yyyy')}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 shrink-0 opacity-50 hover:opacity-100"
                  onClick={() => deleteIncomeEntry(entry.id)}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            )
          })}
        </div>
        {incomeEntries.length === 0 && (
          <div className="px-6 py-8 text-center text-muted-foreground text-sm">
            <DollarSign className="w-8 h-8 mx-auto mb-2 opacity-50" />
            No income entries yet. Add your first one above!
          </div>
        )}
      </CardContent>
    </Card>
  )
}

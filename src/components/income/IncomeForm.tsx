'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useAppStore } from '@/store/useAppStore'
import { PLATFORMS, QUICK_ADD_AMOUNTS } from '@/lib/constants'
import { Plus } from 'lucide-react'

export function IncomeForm() {
  const { addIncomeEntry } = useAppStore()
  const [platformId, setPlatformId] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!platformId || !amount || !date) return

    addIncomeEntry({
      platformId,
      amount: parseFloat(amount),
      date,
      notes,
      category: PLATFORMS.find((p) => p.id === platformId)?.name || 'Other',
    })

    setAmount('')
    setNotes('')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 2000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Income
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Platform Selector */}
          <div className="space-y-2">
            <Label>Platform</Label>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {PLATFORMS.map((platform) => (
                <button
                  key={platform.id}
                  type="button"
                  onClick={() => setPlatformId(platform.id)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg border transition-all ${
                    platformId === platform.id
                      ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                      : 'border-border hover:border-primary/50 hover:bg-muted/50'
                  }`}
                >
                  <span className="text-xl">{platform.icon}</span>
                  <span className="text-[10px] font-medium truncate w-full text-center">{platform.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <Label htmlFor="amount">Amount</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="text-lg font-semibold"
            />
            <div className="flex gap-2 flex-wrap">
              {QUICK_ADD_AMOUNTS.map((quickAmount) => (
                <button
                  key={quickAmount}
                  type="button"
                  onClick={() => setAmount(quickAmount.toString())}
                  className="px-3 py-1 text-xs font-medium rounded-full border border-border hover:bg-muted transition-colors"
                >
                  ${quickAmount}
                </button>
              ))}
            </div>
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              placeholder="Optional notes..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
            />
          </div>

          <Button type="submit" className="w-full" disabled={!platformId || !amount || !date}>
            {submitted ? '✓ Added!' : 'Add Income'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

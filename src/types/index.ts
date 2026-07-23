export interface Platform {
  id: string
  name: string
  icon: string
  color: string
}

export interface IncomeEntry {
  id: string
  platformId: string
  amount: number
  date: string
  notes: string
  category: string
  createdAt: string
}

export interface ExpenseEntry {
  id: string
  category: string
  amount: number
  date: string
  notes: string
  taxDeductible: boolean
  createdAt: string
}

export interface DashboardSummary {
  totalIncome: number
  totalExpenses: number
  netProfit: number
  taxEstimate: number
}

import { create } from 'zustand'
import { IncomeEntry, ExpenseEntry } from '@/types'

interface AppState {
  incomeEntries: IncomeEntry[]
  expenseEntries: ExpenseEntry[]
  sidebarOpen: boolean
  darkMode: boolean
  addIncomeEntry: (entry: Omit<IncomeEntry, 'id' | 'createdAt'>) => void
  updateIncomeEntry: (id: string, updates: Partial<IncomeEntry>) => void
  deleteIncomeEntry: (id: string) => void
  addExpenseEntry: (entry: Omit<ExpenseEntry, 'id' | 'createdAt'>) => void
  updateExpenseEntry: (id: string, updates: Partial<ExpenseEntry>) => void
  deleteExpenseEntry: (id: string) => void
  toggleSidebar: () => void
  toggleDarkMode: () => void
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}

// Seed data for demo
const SEED_INCOME: IncomeEntry[] = [
  { id: '1', platformId: 'uber', amount: 245.80, date: '2026-07-22', notes: 'Morning & evening shifts', category: 'rideshare', createdAt: '2026-07-22T18:00:00Z' },
  { id: '2', platformId: 'doordash', amount: 189.50, date: '2026-07-21', notes: 'Lunch rush deliveries', category: 'delivery', createdAt: '2026-07-21T16:00:00Z' },
  { id: '3', platformId: 'upwork', amount: 750.00, date: '2026-07-20', notes: 'Website redesign project - milestone 1', category: 'freelance', createdAt: '2026-07-20T12:00:00Z' },
  { id: '4', platformId: 'fiverr', amount: 125.00, date: '2026-07-19', notes: 'Logo design for client', category: 'freelance', createdAt: '2026-07-19T14:00:00Z' },
  { id: '5', platformId: 'airbnb', amount: 890.00, date: '2026-07-18', notes: 'Guest checkout - weekend stay', category: 'rental', createdAt: '2026-07-18T10:00:00Z' },
  { id: '6', platformId: 'uber', amount: 312.40, date: '2026-07-17', notes: 'Airport runs', category: 'rideshare', createdAt: '2026-07-17T20:00:00Z' },
  { id: '7', platformId: 'instacart', amount: 167.25, date: '2026-07-16', notes: 'Batch deliveries', category: 'delivery', createdAt: '2026-07-16T15:00:00Z' },
  { id: '8', platformId: 'etsy', amount: 340.00, date: '2026-07-15', notes: 'Handmade jewelry orders', category: 'ecommerce', createdAt: '2026-07-15T09:00:00Z' },
]

const SEED_EXPENSES: ExpenseEntry[] = [
  { id: '1', category: 'car_vehicle', amount: 45.80, date: '2026-07-22', notes: 'Gas fill-up for deliveries', taxDeductible: true, createdAt: '2026-07-22T08:00:00Z' },
  { id: '2', category: 'software', amount: 15.99, date: '2026-07-21', notes: 'Figma subscription', taxDeductible: true, createdAt: '2026-07-21T10:00:00Z' },
  { id: '3', category: 'marketing', amount: 50.00, date: '2026-07-20', notes: 'Facebook ads for Upwork portfolio', taxDeductible: true, createdAt: '2026-07-20T11:00:00Z' },
  { id: '4', category: 'internet_phone', amount: 89.99, date: '2026-07-19', notes: 'Internet bill - 50% business use', taxDeductible: true, createdAt: '2026-07-19T07:00:00Z' },
  { id: '5', category: 'supplies', amount: 34.50, date: '2026-07-18', notes: 'Printer ink and paper', taxDeductible: true, createdAt: '2026-07-18T13:00:00Z' },
  { id: '6', category: 'car_vehicle', amount: 52.30, date: '2026-07-17', notes: 'Gas fill-up', taxDeductible: true, createdAt: '2026-07-17T07:30:00Z' },
]

export const useAppStore = create<AppState>((set) => ({
  incomeEntries: SEED_INCOME,
  expenseEntries: SEED_EXPENSES,
  sidebarOpen: false,
  darkMode: false,

  addIncomeEntry: (entry) =>
    set((state) => ({
      incomeEntries: [
        { ...entry, id: generateId(), createdAt: new Date().toISOString() },
        ...state.incomeEntries,
      ],
    })),

  updateIncomeEntry: (id, updates) =>
    set((state) => ({
      incomeEntries: state.incomeEntries.map((e) =>
        e.id === id ? { ...e, ...updates } : e
      ),
    })),

  deleteIncomeEntry: (id) =>
    set((state) => ({
      incomeEntries: state.incomeEntries.filter((e) => e.id !== id),
    })),

  addExpenseEntry: (entry) =>
    set((state) => ({
      expenseEntries: [
        { ...entry, id: generateId(), createdAt: new Date().toISOString() },
        ...state.expenseEntries,
      ],
    })),

  updateExpenseEntry: (id, updates) =>
    set((state) => ({
      expenseEntries: state.expenseEntries.map((e) =>
        e.id === id ? { ...e, ...updates } : e
      ),
    })),

  deleteExpenseEntry: (id) =>
    set((state) => ({
      expenseEntries: state.expenseEntries.filter((e) => e.id !== id),
    })),

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
}))

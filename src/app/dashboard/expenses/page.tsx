import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { ExpenseForm } from '@/components/expenses/ExpenseForm'
import { ExpenseList } from '@/components/expenses/ExpenseList'

export default function ExpensesPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Expenses</h1>
          <p className="text-muted-foreground text-sm">Log business expenses and track tax deductions</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ExpenseForm />
          <ExpenseList />
        </div>
      </div>
    </DashboardLayout>
  )
}

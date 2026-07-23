import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { SummaryCards } from '@/components/dashboard/SummaryCards'
import { IncomeExpenseChart } from '@/components/dashboard/IncomeExpenseChart'
import { RecentTransactions } from '@/components/dashboard/RecentTransactions'

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground text-sm">Overview of your gig economy finances</p>
        </div>
        <SummaryCards />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <IncomeExpenseChart />
          </div>
          <div className="lg:col-span-2">
            <RecentTransactions />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

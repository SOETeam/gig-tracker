import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { IncomeForm } from '@/components/income/IncomeForm'
import { IncomeList } from '@/components/income/IncomeList'

export default function IncomePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Income</h1>
          <p className="text-muted-foreground text-sm">Track earnings from all your gig platforms</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <IncomeForm />
          <IncomeList />
        </div>
      </div>
    </DashboardLayout>
  )
}

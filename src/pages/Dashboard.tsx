import PageHeader from '@/components/layout/PageHeader';
import KpiCard from '@/components/dashboard/KpiCard';
import { RecentInvoicesCard } from '@/components/dashboard/RecentInvoices';
import OverdueAccountsCard from '@/components/dashboard/OverdueAccountsCard';
import { kpis } from '@/data/dummyData';

export default function Dashboard() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="An overview of your receivables and collection performance."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <KpiCard key={kpi.title} kpi={kpi} />
        ))}
      </div>

      <div className="mt-6 space-y-6">
        <RecentInvoicesCard />
        <OverdueAccountsCard />
      </div>
    </div>
  );
}

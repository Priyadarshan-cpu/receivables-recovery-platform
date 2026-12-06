import { BarChart3 } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import Card from '@/components/ui/Card';
import { kpis } from '@/data/dummyData';

export default function Reports() {
  return (
    <div>
      <PageHeader
        title="Reports"
        subtitle="Summary metrics for the current period. Full reports coming soon."
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.title} className="p-5">
            <p className="text-sm font-medium text-slate-500">{kpi.title}</p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
              {kpi.value}
            </p>
            <p className="mt-3 text-xs font-medium text-slate-500">{kpi.change}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-6 flex flex-col items-center justify-center gap-3 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <BarChart3 className="h-6 w-6" />
        </div>
        <h2 className="text-base font-semibold text-slate-900">
          Detailed charts are on the way
        </h2>
        <p className="max-w-sm text-sm text-slate-500">
          Aging breakdowns, collection trends, and customer reports will appear
          here in a future update.
        </p>
      </Card>
    </div>
  );
}

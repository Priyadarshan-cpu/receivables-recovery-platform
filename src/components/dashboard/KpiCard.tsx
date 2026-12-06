import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Target,
  Wallet,
} from 'lucide-react';
import Card from '@/components/ui/Card';
import type { Kpi } from '@/types';
import { cn } from '@/lib/utils';

const icons = {
  wallet: Wallet,
  alert: AlertTriangle,
  check: CheckCircle2,
  target: Target,
};

const iconStyles = {
  wallet: 'bg-primary-50 text-primary-600',
  alert: 'bg-red-50 text-red-600',
  check: 'bg-emerald-50 text-emerald-600',
  target: 'bg-sky-50 text-sky-600',
};

export default function KpiCard({ kpi }: { kpi: Kpi }) {
  const Icon = icons[kpi.icon];
  const isUp = kpi.trend === 'up';

  return (
    <Card className="p-5 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{kpi.title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {kpi.value}
          </p>
        </div>
        <div
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-lg',
            iconStyles[kpi.icon]
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p
        className={cn(
          'mt-3 flex items-center gap-1 text-xs font-medium',
          isUp ? 'text-emerald-600' : 'text-red-600'
        )}
      >
        {isUp ? (
          <ArrowUpRight className="h-3.5 w-3.5" />
        ) : (
          <ArrowDownRight className="h-3.5 w-3.5" />
        )}
        {kpi.change}
      </p>
    </Card>
  );
}

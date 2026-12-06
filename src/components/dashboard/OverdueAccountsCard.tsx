import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '@/components/ui/Card';
import DataTable from '@/components/ui/DataTable';
import { RiskBadge } from '@/components/ui/Badge';
import { overdueAccounts } from '@/data/dummyData';

export default function OverdueAccountsCard() {
  return (
    <Card>
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4 sm:px-6">
        <h2 className="text-base font-semibold text-slate-900">
          Overdue Accounts
        </h2>
        <Link
          to="/overdue"
          className="flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          View all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <DataTable
        headers={['Customer', 'Amount', 'Days Overdue', 'Risk', 'Owner']}
      >
        {overdueAccounts.map((account) => (
          <tr key={account.id} className="hover:bg-slate-50">
            <td className="px-4 py-3 font-medium text-slate-900">
              {account.customer}
            </td>
            <td className="px-4 py-3 font-medium text-slate-900">
              {account.amount}
            </td>
            <td className="px-4 py-3">
              <span
                className={
                  account.daysOverdue > 30
                    ? 'font-medium text-red-600'
                    : 'text-slate-700'
                }
              >
                {account.daysOverdue} days
              </span>
            </td>
            <td className="px-4 py-3">
              <RiskBadge level={account.risk} />
            </td>
            <td className="px-4 py-3 text-slate-700">{account.owner}</td>
          </tr>
        ))}
      </DataTable>
    </Card>
  );
}

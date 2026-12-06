import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '@/components/ui/Card';
import DataTable from '@/components/ui/DataTable';
import { InvoiceStatusBadge } from '@/components/ui/Badge';
import { recentInvoices } from '@/data/dummyData';
import type { Invoice } from '@/types';

function InvoiceTable({ invoices }: { invoices: Invoice[] }) {
  return (
    <DataTable headers={['Invoice', 'Customer', 'Issued', 'Due', 'Amount', 'Status']}>
      {invoices.map((invoice) => (
        <tr key={invoice.id} className="hover:bg-slate-50">
          <td className="px-4 py-3 font-medium text-slate-900">{invoice.id}</td>
          <td className="px-4 py-3 text-slate-700">{invoice.customer}</td>
          <td className="px-4 py-3 text-slate-500">{invoice.issueDate}</td>
          <td className="px-4 py-3 text-slate-500">{invoice.dueDate}</td>
          <td className="px-4 py-3 font-medium text-slate-900">{invoice.amount}</td>
          <td className="px-4 py-3">
            <InvoiceStatusBadge status={invoice.status} />
          </td>
        </tr>
      ))}
    </DataTable>
  );
}

export { InvoiceTable };

export function RecentInvoicesCard() {
  return (
    <Card>
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4 sm:px-6">
        <h2 className="text-base font-semibold text-slate-900">Recent Invoices</h2>
        <Link
          to="/invoices"
          className="flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          View all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <InvoiceTable invoices={recentInvoices} />
    </Card>
  );
}

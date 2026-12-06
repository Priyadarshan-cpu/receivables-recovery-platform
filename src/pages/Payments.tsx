import PageHeader from '@/components/layout/PageHeader';
import Card from '@/components/ui/Card';
import DataTable from '@/components/ui/DataTable';
import { payments } from '@/data/dummyData';

export default function Payments() {
  return (
    <div>
      <PageHeader
        title="Payments"
        subtitle="Payments received against your invoices."
      />
      <Card>
        <DataTable headers={['Payment', 'Customer', 'Invoice', 'Date', 'Method', 'Amount']}>
          {payments.map((payment) => (
            <tr key={payment.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-medium text-slate-900">{payment.id}</td>
              <td className="px-4 py-3 text-slate-700">{payment.customer}</td>
              <td className="px-4 py-3 text-slate-500">{payment.invoiceId}</td>
              <td className="px-4 py-3 text-slate-500">{payment.date}</td>
              <td className="px-4 py-3 text-slate-700">{payment.method}</td>
              <td className="px-4 py-3 font-medium text-emerald-600">{payment.amount}</td>
            </tr>
          ))}
        </DataTable>
      </Card>
    </div>
  );
}

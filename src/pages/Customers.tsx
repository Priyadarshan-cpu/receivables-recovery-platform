import PageHeader from '@/components/layout/PageHeader';
import Card from '@/components/ui/Card';
import DataTable from '@/components/ui/DataTable';
import { InvoiceStatusBadge } from '@/components/ui/Badge';
import { customers } from '@/data/dummyData';

export default function Customers() {
  return (
    <div>
      <PageHeader
        title="Customers"
        subtitle="All customers and their current balance status."
      />
      <Card>
        <DataTable
          headers={['Customer', 'Company', 'Email', 'Total Invoiced', 'Outstanding', 'Status']}
        >
          {customers.map((customer) => (
            <tr key={customer.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-medium text-slate-900">{customer.name}</td>
              <td className="px-4 py-3 text-slate-700">{customer.company}</td>
              <td className="px-4 py-3 text-slate-500">{customer.email}</td>
              <td className="px-4 py-3 text-slate-700">{customer.totalInvoiced}</td>
              <td className="px-4 py-3 font-medium text-slate-900">{customer.outstanding}</td>
              <td className="px-4 py-3">
                <InvoiceStatusBadge status={customer.status} />
              </td>
            </tr>
          ))}
        </DataTable>
      </Card>
    </div>
  );
}

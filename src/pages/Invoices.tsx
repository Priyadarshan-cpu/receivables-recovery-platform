import PageHeader from '@/components/layout/PageHeader';
import Card from '@/components/ui/Card';
import { InvoiceTable } from '@/components/dashboard/RecentInvoices';
import { recentInvoices } from '@/data/dummyData';

export default function Invoices() {
  return (
    <div>
      <PageHeader
        title="Invoices"
        subtitle="Every invoice issued, with its current payment status."
      />
      <Card>
        <InvoiceTable invoices={recentInvoices} />
      </Card>
    </div>
  );
}

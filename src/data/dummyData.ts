import type {
  Customer,
  Invoice,
  Kpi,
  OverdueAccount,
  Payment,
} from '@/types';

export const kpis: Kpi[] = [
  {
    title: 'Total Receivables',
    value: '$1,845,200',
    change: '+4.2% vs last month',
    trend: 'up',
    icon: 'wallet',
  },
  {
    title: 'Overdue Amount',
    value: '$312,480',
    change: '+8.1% vs last month',
    trend: 'down',
    icon: 'alert',
  },
  {
    title: 'Amount Collected',
    value: '$954,750',
    change: '+12.6% vs last month',
    trend: 'up',
    icon: 'check',
  },
  {
    title: 'Collection Rate',
    value: '76.4%',
    change: '+2.3% vs last month',
    trend: 'up',
    icon: 'target',
  },
];

export const recentInvoices: Invoice[] = [
  { id: 'INV-1094', customer: 'Acme Manufacturing', issueDate: 'Dec 02, 2026', dueDate: 'Jan 01, 2027', amount: '$48,200', status: 'pending' },
  { id: 'INV-1093', customer: 'Northwind Traders', issueDate: 'Dec 01, 2026', dueDate: 'Dec 31, 2026', amount: '$12,850', status: 'paid' },
  { id: 'INV-1092', customer: 'Globex Corporation', issueDate: 'Nov 28, 2026', dueDate: 'Dec 28, 2026', amount: '$96,400', status: 'overdue' },
  { id: 'INV-1091', customer: 'Sterling & Co.', issueDate: 'Nov 25, 2026', dueDate: 'Dec 25, 2026', amount: '$7,320', status: 'pending' },
  { id: 'INV-1090', customer: 'Bluewater Logistics', issueDate: 'Nov 20, 2026', dueDate: 'Dec 20, 2026', amount: '$23,975', status: 'overdue' },
  { id: 'INV-1089', customer: 'Harborview Health', issueDate: 'Nov 18, 2026', dueDate: 'Dec 18, 2026', amount: '$54,100', status: 'paid' },
  { id: 'INV-1088', customer: 'Summit Retail Group', issueDate: 'Nov 15, 2026', dueDate: 'Dec 15, 2026', amount: '$18,640', status: 'draft' },
];

export const overdueAccounts: OverdueAccount[] = [
  { id: '1', customer: 'Globex Corporation', company: 'Globex Corp', amount: '$96,400', daysOverdue: 38, risk: 'high', owner: 'Sarah Chen' },
  { id: '2', customer: 'Bluewater Logistics', company: 'Bluewater LLC', amount: '$23,975', daysOverdue: 24, risk: 'medium', owner: 'Marcus Reed' },
  { id: '3', customer: 'Initech Solutions', company: 'Initech', amount: '$61,220', daysOverdue: 19, risk: 'high', owner: 'Sarah Chen' },
  { id: '4', customer: 'Vandelay Industries', company: 'Vandelay Group', amount: '$34,860', daysOverdue: 12, risk: 'medium', owner: 'Priya Patel' },
  { id: '5', customer: 'Oakwood Foods', company: 'Oakwood Inc.', amount: '$9,540', daysOverdue: 6, risk: 'low', owner: 'Marcus Reed' },
];

export const customers: Customer[] = [
  { id: '1', name: 'Elena Novak', company: 'Acme Manufacturing', email: 'elena@acmemfg.com', totalInvoiced: '$284,300', outstanding: '$48,200', status: 'pending' },
  { id: '2', name: 'David Kim', company: 'Northwind Traders', email: 'd.kim@northwind.co', totalInvoiced: '$152,900', outstanding: '$0', status: 'paid' },
  { id: '3', name: 'Rachel Torres', company: 'Globex Corporation', email: 'rachel@globex.com', totalInvoiced: '$310,150', outstanding: '$96,400', status: 'overdue' },
  { id: '4', name: 'Tom Becker', company: 'Sterling & Co.', email: 'tbecker@sterling.com', totalInvoiced: '$47,800', outstanding: '$7,320', status: 'pending' },
  { id: '5', name: 'Maya Johnson', company: 'Bluewater Logistics', email: 'maya@bluewater.io', totalInvoiced: '$198,640', outstanding: '$23,975', status: 'overdue' },
  { id: '6', name: 'James O\u2019Neal', company: 'Harborview Health', email: 'joneal@harborview.org', totalInvoiced: '$421,020', outstanding: '$0', status: 'paid' },
];

export const payments: Payment[] = [
  { id: 'PAY-0231', customer: 'Northwind Traders', invoiceId: 'INV-1093', date: 'Dec 03, 2026', method: 'Bank transfer', amount: '$12,850' },
  { id: 'PAY-0230', customer: 'Harborview Health', invoiceId: 'INV-1089', date: 'Dec 01, 2026', method: 'ACH', amount: '$54,100' },
  { id: 'PAY-0229', customer: 'Acme Manufacturing', invoiceId: 'INV-1085', date: 'Nov 29, 2026', method: 'Credit card', amount: '$31,400' },
  { id: 'PAY-0228', customer: 'Sterling & Co.', invoiceId: 'INV-1084', date: 'Nov 27, 2026', method: 'Check', amount: '$15,720' },
  { id: 'PAY-0227', customer: 'Vandelay Industries', invoiceId: 'INV-1082', date: 'Nov 24, 2026', method: 'Bank transfer', amount: '$64,900' },
];

export const aiSuggestions = [
  {
    title: 'Prioritize Globex Corporation',
    description: 'This account is 38 days overdue on $96,400. Historical data suggests a polite but firm escalation email today yields the best recovery odds.',
  },
  {
    title: 'Send reminder to Bluewater Logistics',
    description: 'Payment behavior shows invoices are settled within 3 days of the second reminder. A follow-up is recommended now.',
  },
  {
    title: 'Offer payment plan to Oakwood Foods',
    description: 'The small overdue balance and low risk profile make a 30-day split plan highly likely to succeed.',
  },
];

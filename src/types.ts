export type InvoiceStatus = 'paid' | 'pending' | 'overdue' | 'draft';
export type RiskLevel = 'low' | 'medium' | 'high';

export interface Kpi {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: 'wallet' | 'alert' | 'check' | 'target';
}

export interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  totalInvoiced: string;
  outstanding: string;
  status: InvoiceStatus;
}

export interface Invoice {
  id: string;
  customer: string;
  issueDate: string;
  dueDate: string;
  amount: string;
  status: InvoiceStatus;
}

export interface OverdueAccount {
  id: string;
  customer: string;
  company: string;
  amount: string;
  daysOverdue: number;
  risk: RiskLevel;
  owner: string;
}

export interface Payment {
  id: string;
  customer: string;
  invoiceId: string;
  date: string;
  method: 'Bank transfer' | 'Credit card' | 'ACH' | 'Check';
  amount: string;
}

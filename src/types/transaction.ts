export type Currency = 'USD' | 'EUR';

export type TransactionType = 'deposit' | 'withdraw' | 'transfer';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  currency: Currency;
  date: string;
}

export interface TransactionFilters {
  startDate?: string;
  endDate?: string;
  types: TransactionType[];
  minAmount?: number;
}

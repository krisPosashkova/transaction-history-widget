import { type Currency, type Transaction, type TransactionType } from '../types/transaction';

const currencies: Currency[] = ['USD', 'EUR'];
const types: TransactionType[] = ['deposit', 'withdraw', 'transfer'];

export interface GenerateOptions {
  count?: number;
  startDate?: Date;
  daysSpan?: number;
}

const randomItem = <T>(arr: T[]): T => {
  return arr[Math.floor(Math.random() * arr.length)];
};

const randomAmount = (type: TransactionType): number => {
  const base = type === 'deposit' ? 1000 : 300;
  const variance = Math.random() * (type === 'deposit' ? 4000 : 1200);
  const amount = base + variance;
  return Math.round(amount * 100) / 100;
};

export const generateTransactions = (opts: GenerateOptions = {}): Transaction[] => {
  const count = opts.count ?? 12000;
  const daysSpan = opts.daysSpan ?? 365;
  const end = new Date();
  const start = opts.startDate ?? new Date(end.getTime() - daysSpan * 24 * 60 * 60 * 1000);

  const arr: Transaction[] = new Array(count);
  for (let i = 0; i < count; i++) {
    const type = randomItem(types);
    const currency = randomItem(currencies);
    const t = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));

    t.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));

    arr[i] = {
      id: `t${i + 1}`,
      type,
      amount: randomAmount(type),
      currency,
      date: t.toISOString(),
    };
  }

  arr.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  return arr;
};

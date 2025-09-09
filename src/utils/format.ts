import { parseISO, format } from 'date-fns';

export const formatDate = (iso: string): string => {
  const date = parseISO(iso);
  return format(date, 'HH:mm dd-MM-yyyy');
};

export const formatAmount = (n: number): string => {
  return n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

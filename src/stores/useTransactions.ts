import { defineStore } from 'pinia';
import type { Transaction, TransactionFilters, TransactionType } from '../types/transaction';
import { computed, ref } from 'vue';
import { generateTransactions } from '../mocks/generateTransactions';
import { clamp } from '@vueuse/shared';

export interface LoadState<T> {
  data: T;
  loading: boolean;
  error: string | null;
}

const applyFilters = (items: Transaction[], filters: TransactionFilters): Transaction[] => {
  const { startDate, endDate, types, minAmount } = filters;
  const startTs = startDate ? new Date(startDate).getTime() : -Infinity;
  const endTs = endDate ? new Date(endDate).getTime() : Infinity;
  return items.filter((t) => {
    const ts = new Date(t.date).getTime();
    if (ts < startTs || ts > endTs) return false;
    if (types.length && !types.includes(t.type)) return false;
    if (minAmount != null && t.amount < minAmount) return false;
    return true;
  });
};

const buildCumulativeSeries = (items: Transaction[]): { x: Date; y: number }[] => {
  let balance = 0;
  return items
    .slice()
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map((t) => {
      if (t.type === 'deposit') balance += t.amount;
      else if (t.type === 'withdraw') balance -= t.amount;
      else balance += 0;
      return { x: new Date(t.date), y: Number(balance.toFixed(2)) };
    });
};

export const useTransactions = defineStore('transactions', () => {
  const state = ref<LoadState<Transaction[]>>({ data: [], loading: false, error: null });

  const filters = ref<TransactionFilters>({
    types: [],
    startDate: undefined,
    endDate: undefined,
    minAmount: undefined,
  });

  const page = ref(1);
  const pageSize = ref(50);

  const loadMock = async (count = 12000): Promise<void> => {
    state.value.loading = true;
    state.value.error = null;
    try {
      await new Promise((r) => setTimeout(r, 250));
      state.value.data = generateTransactions({ count });
    } catch (e: any) {
      state.value.error = e?.message ?? 'Unknown error';
    } finally {
      state.value.loading = false;
    }
  };

  const setFilters = (next: Partial<TransactionFilters>) => {
    filters.value = { ...filters.value, ...next };
    page.value = 1;
  };

  const toggleType = (t: TransactionType) => {
    const list = new Set(filters.value.types);
    if (list.has(t)) list.delete(t);
    else list.add(t);
    setFilters({ types: Array.from(list) });
  };

  const filtered = computed(() => applyFilters(state.value.data, filters.value));

  const totalItems = computed(() => filtered.value.length);
  const totalPages = computed(() => Math.max(1, Math.ceil(totalItems.value / pageSize.value)));

  const pageItems = computed(() => {
    const start = (page.value - 1) * pageSize.value;
    return filtered.value.slice(start, start + pageSize.value);
  });

  const cumulativeSeries = computed(() => buildCumulativeSeries(filtered.value));

  const goto = (p: number) => {
    const clamped = clamp(Math.floor(p), 1, totalPages.value);
    page.value = clamped;
  };

  const nextPage = () => {
    goto(page.value + 1);
  };
  const prevPage = () => {
    goto(page.value - 1);
  };

  return {
    state,
    filters,
    page,
    pageSize,
    loadMock,
    setFilters,
    toggleType,
    filtered,
    totalItems,
    totalPages,
    pageItems,
    cumulativeSeries,
    goto,
    nextPage,
    prevPage,
  };
});

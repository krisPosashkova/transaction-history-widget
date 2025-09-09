<template>
  <div class="thw-table widget-card" role="region" aria-label="Transactions table">
    <div class="thw-table__header row">
      <h2 class="thw-table__title section-title">Transactions</h2>
      <div class="thw-table__sort row">
        <label class="thw-table__sort-label text-muted" for="sort">Sort</label>
        <select id="sort" class="thw-table__sort-select select" v-model="sortBy">
          <option value="date-desc">Date ↓</option>
          <option value="date-asc">Date ↑</option>
          <option value="amount-desc">Amount ↓</option>
          <option value="amount-asc">Amount ↑</option>
        </select>
      </div>
    </div>

    <div class="thw-table__body" role="region" aria-live="polite">
      <div v-if="loading" class="thw-table__status text-muted">Loading…</div>
      <div v-else-if="error" role="alert" class="thw-table__status">Error: {{ error }}</div>
      <div v-else-if="items.length === 0" class="thw-table__status text-muted">No data</div>

      <table v-else class="thw-table__grid table" aria-rowcount="-1">
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Type</th>
            <th scope="col">Amount</th>
            <th scope="col">Currency</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="t in sorted" :key="t.id">
            <td>{{ formatDate(t.date) }}</td>
            <td>
              <span class="badge">{{ t.type }}</span>
            </td>
            <td>{{ formatAmount(t.amount) }}</td>
            <td>{{ t.currency }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="thw-table__footer row mt-2">
      <div class="thw-table__summary text-muted">
        Total: {{ totalItems }} • Page {{ page }} / {{ totalPages }}
      </div>
      <div class="thw-table__pager pager">
        <button
          class="thw-table__btn button"
          @click="$emit('prev')"
          :disabled="page <= 1"
          aria-label="Previous page"
        >
          ◀
        </button>
        <input
          class="thw-table__page-input input"
          type="number"
          min="1"
          :max="totalPages"
          :value="page"
          @input="onPage"
          aria-label="Page number"
        />
        <button
          class="thw-table__btn button"
          @click="$emit('next')"
          :disabled="page >= totalPages"
          aria-label="Next page"
        >
          ▶
        </button>
        <select
          class="thw-table__page-size select"
          v-model.number="localPageSize"
          aria-label="Page size"
        >
          <option :value="25">25</option>
          <option :value="50">50</option>
          <option :value="100">100</option>
          <option :value="250">250</option>
        </select>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { Transaction } from '../../types/transaction';
import { formatAmount, formatDate } from '../../utils/format';

const props = defineProps<{
  items: Transaction[];
  loading: boolean;
  error: string | null;
  totalItems: number;
  page: number;
  totalPages: number;
  pageSize: number;
}>();

const emit = defineEmits<{
  (e: 'next'): void;
  (e: 'prev'): void;
  (e: 'goto', page: number): void;
  (e: 'pageSize', size: number): void;
}>();

const sortBy = ref<'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'>('date-desc');

const sorted = computed(() => {
  const arr = props.items.slice();
  switch (sortBy.value) {
    case 'date-asc':
      return arr.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    case 'date-desc':
      return arr.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    case 'amount-asc':
      return arr.sort((a, b) => a.amount - b.amount);
    case 'amount-desc':
      return arr.sort((a, b) => b.amount - a.amount);
  }
});

const onPage = (e: Event) => {
  const v = Number((e.target as HTMLInputElement).value);
  if (Number.isFinite(v)) emit('goto', v);
};

const localPageSize = ref(props.pageSize);
watch(localPageSize, (n) => emit('pageSize', n));
</script>

<style scoped lang="scss">
.thw-table {
  display: flex;
  flex-direction: column;
  height: var(--thw-table-height, 460px);

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex: 0 0 auto;
  }
  &__sort {
    gap: 6px;
  }

  &__body {
    flex: 1 1 auto;
    overflow: auto;
    min-height: 0;
  }

  &__grid {
    width: 100%;
  }

  &__footer {
    justify-content: space-between;
    align-items: center;
    flex: 0 0 auto;
  }
  &__page-input {
    width: 80px;
  }
}
</style>

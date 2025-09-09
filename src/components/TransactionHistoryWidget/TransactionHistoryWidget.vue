<template>
  <div class="thw">
    <div class="thw__card widget-card">
      <h2 class="thw__title section-title">Transaction history</h2>
      <FiltersPanel
        :start-date="filters.startDate"
        :end-date="filters.endDate"
        :min-amount="filters.minAmount"
        :types="filters.types"
        @change="onFilters"
        @toggle-type="toggleType"
      />
    </div>

    <div class="thw__content row mt-3">
      <div class="thw__col-left">
        <TransactionsTable
          :items="pageItems"
          :loading="state.loading"
          :error="state.error"
          :total-items="totalItems"
          :page="page"
          :total-pages="totalPages"
          :page-size="pageSize"
          @next="nextPage"
          @prev="prevPage"
          @goto="goto"
          @page-size="(n: number) => (pageSize = n)"
        />
      </div>
      <div class="thw__col-right">
        <BalanceMiniChart :series="cumulativeSeries" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, watch } from 'vue';
import { storeToRefs } from 'pinia';
import FiltersPanel from './FiltersPanel.vue';
import TransactionsTable from './TransactionsTable.vue';
import BalanceMiniChart from './BalanceMiniChart.vue';
import { useTransactions } from '../../stores/useTransactions';
import { useDebounceFn } from '@vueuse/core';

const tx = useTransactions();
const { state, filters, page, pageSize, pageItems, totalItems, totalPages, cumulativeSeries } =
  storeToRefs(tx);
const { loadMock, setFilters, toggleType, nextPage, prevPage, goto } = tx;

onMounted(() => {
  loadMock(12000);
});

const onFilters = (p: Partial<typeof filters.value>) => {
  setFilters(p);
};

const debouncedSetFilters = useDebounceFn((p: Partial<typeof filters.value>) => setFilters(p), 150);
watch(filters, (f) => debouncedSetFilters(f), { deep: true });
</script>

<style scoped lang="scss">
.thw {
  display: block;
  &__content {
    align-items: flex-start;
  }
  &__col-left {
    flex: 2;
    min-width: 480px;
  }
  &__col-right {
    flex: 1;
    min-width: 280px;
  }
}
</style>

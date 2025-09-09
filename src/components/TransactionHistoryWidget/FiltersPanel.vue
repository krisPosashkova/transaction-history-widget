<template>
  <div class="thw-filters row wrap" role="region" aria-label="Transaction filters">
    <div class="thw-filters__group row">
      <label class="thw-filters__label text-muted" for="start">From</label>
      <input
        id="start"
        class="thw-filters__input input"
        type="datetime-local"
        :value="startLocal"
        @input="onStart($event)"
      />
    </div>
    <div class="thw-filters__group row">
      <label class="thw-filters__label text-muted" for="end">To</label>
      <input
        id="end"
        class="thw-filters__input input"
        type="datetime-local"
        :value="endLocal"
        @input="onEnd($event)"
      />
    </div>
    <div class="thw-filters__group row">
      <label class="thw-filters__label text-muted" for="min">Amount ≥</label>
      <input
        id="min"
        class="thw-filters__input input"
        type="number"
        min="0"
        step="0.01"
        :value="minAmount ?? ''"
        @input="onMin($event)"
      />
    </div>

    <fieldset class="thw-filters__fieldset row">
      <legend class="thw-filters__legend text-muted">Type</legend>
      <label class="thw-filters__badge badge">
        <input
          type="checkbox"
          value="deposit"
          :checked="types.includes('deposit')"
          @change="toggle('deposit')"
        />
        deposit
      </label>
      <label class="thw-filters__badge badge">
        <input
          type="checkbox"
          value="withdraw"
          :checked="types.includes('withdraw')"
          @change="toggle('withdraw')"
        />
        withdraw
      </label>
      <label class="thw-filters__badge badge">
        <input
          type="checkbox"
          value="transfer"
          :checked="types.includes('transfer')"
          @change="toggle('transfer')"
        />
        transfer
      </label>
    </fieldset>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { TransactionType } from '../../types/transaction';

const props = defineProps<{
  startDate?: string;
  endDate?: string;
  minAmount?: number;
  types: TransactionType[];
}>();
const emit = defineEmits<{
  (
    e: 'change',
    payload: Partial<{
      startDate?: string;
      endDate?: string;
      minAmount?: number;
      types: TransactionType[];
    }>,
  ): void;
  (e: 'toggleType', t: TransactionType): void;
}>();

const toLocalValue = (iso?: string) => {
  if (!iso) return '';
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const startLocal = computed(() => toLocalValue(props.startDate));
const endLocal = computed(() => toLocalValue(props.endDate));

const onStart = (e: Event) => {
  const v = (e.target as HTMLInputElement).value;
  emit('change', { startDate: v ? new Date(v).toISOString() : undefined });
};
const onEnd = (e: Event) => {
  const v = (e.target as HTMLInputElement).value;
  emit('change', { endDate: v ? new Date(v).toISOString() : undefined });
};
const onMin = (e: Event) => {
  const v = (e.target as HTMLInputElement).value;
  const num = v === '' ? undefined : Number(v);
  emit('change', { minAmount: Number.isFinite(num as number) ? (num as number) : undefined });
};
const toggle = (t: TransactionType) => {
  emit('toggleType', t);
};
</script>

<style scoped lang="scss">
.thw-filters {
  &__group {
    gap: 6px;
  }
  &__fieldset {
    gap: var(--space);
    border: 0;
    padding: 0;
    margin: 0;
  }
  &__legend {
    margin-bottom: var(--space);
  }
}
</style>

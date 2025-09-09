# Transaction History Widget

Vue 3 + Vite + TypeScript transaction history widget with filters, pagination, and a mini cumulative balance chart (Chart.js). Optimized for 10,000+ rows.

## Run

1. nvm use 22
2. yarn
3. yarn dev (http://localhost:5173)

## Component usage

Import the component and place it on your page:

```vue
<script setup lang="ts">
import TransactionHistoryWidget from '@/components/TransactionHistoryWidget/TransactionHistoryWidget.vue';
</script>

<template>
  <TransactionHistoryWidget />
</template>
```

## Replace mocks with API

Open `src/stores/useTransactions.ts` and replace the `loadMock()` function with your API request that returns `Transaction[]`.

## Structure

- src/components/TransactionHistoryWidget/\* — main widget, table, filters, chart
- src/stores/useTransactions.ts — state, filters, pagination, derived data
- src/mocks/generateTransactions.ts — generator of 12,000 transactions
- src/types/transaction.ts — types
- src/utils/format.ts — date/amount formatting
- src/styles — SCSS styles

## Accessibility

- Field labels, ARIA attributes, live regions for loading/empty/error states

## Производительность

- Пагинация 25/50/100/250
- Мемоизированные вычисления через `computed`
- Стабильные ключи строк `:key="t.id"`

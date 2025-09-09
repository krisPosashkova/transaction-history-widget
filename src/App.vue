<template>
  <main class="page">
    <section class="container">
      <h1>Transaction History Widget Demo</h1>
      <TransactionHistoryWidget />
    </section>
  </main>
</template>

<script setup lang="ts">
import TransactionHistoryWidget from './components/TransactionHistoryWidget/TransactionHistoryWidget.vue';
</script>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  background: #0f172a;
  color: #e2e8f0;
}
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px 16px;
}
</style>

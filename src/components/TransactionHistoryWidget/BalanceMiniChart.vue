<template>
  <div class="thw-chart widget-card" role="img" aria-label="Mini cumulative balance chart">
    <h2 class="thw-chart__title section-title">Balance</h2>
    <div v-if="series.length === 0" class="thw-chart__empty text-muted">No data for chart</div>
    <Line v-else :data="chartData" :options="chartOptions" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Line } from 'vue-chartjs';
import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  TimeScale,
  Tooltip,
  Filler,
} from 'chart.js';
import 'chartjs-adapter-date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Legend,
  Tooltip,
  TimeScale,
  Filler,
);

const props = defineProps<{ series: { x: Date; y: number }[] }>();

const chartData = computed(() => ({
  labels: props.series.map((p) => p.x),
  datasets: [
    {
      label: 'Balance',
      data: props.series.map((p) => p.y),
      borderColor: '#22d3ee',
      backgroundColor: 'rgba(34,211,238,0.15)',
      tension: 0.2,
      fill: true,
      pointRadius: 0,
      borderWidth: 2,
    },
  ],
}));

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    x: {
      type: 'time' as const,
      ticks: { color: '#94a3b8' },
      grid: { color: 'rgba(148,163,184,0.2)' },
    },
    y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(148,163,184,0.2)' } },
  },
  plugins: { legend: { display: false }, tooltip: { intersect: false, mode: 'index' as const } },
};
</script>

<style scoped lang="scss">
.thw-chart {
  height: 280px;
}
</style>

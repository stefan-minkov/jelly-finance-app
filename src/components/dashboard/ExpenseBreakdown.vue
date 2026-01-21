<template>
  <Card class="p-6">
    <h3 class="text-lg font-semibold text-foreground">Expense Breakdown</h3>
    <div class="mt-6">
      <!-- Chart placeholder - Replace with Vue-compatible charting library like vue-echarts or vue-chartjs -->
      <div class="flex h-[300px] items-center justify-center rounded-lg border border-border bg-muted/50">
        <p class="text-sm text-muted-foreground">Pie chart visualization - Install vue-echarts or vue-chartjs for charts</p>
      </div>
    </div>
  </Card>
</template>

<script setup lang="ts">
import Card from '@/components/ui/Card.vue'

const data = [
  { name: 'Housing', value: 1200, fill: 'var(--color-chart-1)' },
  { name: 'Food & Dining', value: 450, fill: 'var(--color-chart-2)' },
  { name: 'Transportation', value: 380, fill: 'var(--color-chart-3)' },
  { name: 'Entertainment', value: 220, fill: 'var(--color-chart-4)' },
  { name: 'Other', value: 200, fill: 'var(--color-chart-5)' },
]
</script>

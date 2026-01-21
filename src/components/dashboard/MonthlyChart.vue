<template>
  <Card class="p-6">
    <h3 class="text-lg font-semibold text-foreground">Income vs Expenses</h3>
    <div class="mt-6">
      <!-- Chart placeholder - Replace with Vue-compatible charting library like vue-echarts or vue-chartjs -->
      <div class="flex h-[300px] items-center justify-center rounded-lg border border-border bg-muted/50">
        <p class="text-sm text-muted-foreground">Chart visualization - Install vue-echarts or vue-chartjs for charts</p>
      </div>
    </div>
  </Card>
</template>

<script setup lang="ts">
import Card from '@/components/ui/Card.vue'

// Chart data
const data = [
  { month: 'Jan', income: 5200, expenses: 2100, savings: 3100 },
  { month: 'Feb', income: 5200, expenses: 2300, savings: 2900 },
  { month: 'Mar', income: 5200, expenses: 1900, savings: 3300 },
  { month: 'Apr', income: 5200, expenses: 2500, savings: 2700 },
  { month: 'May', income: 5200, expenses: 2200, savings: 3000 },
  { month: 'Jun', income: 5200, expenses: 2800, savings: 2400 },
]
</script>

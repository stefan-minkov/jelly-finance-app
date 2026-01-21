<template>
  <div class="space-y-6 p-6">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-bold text-foreground">Welcome back, Alex</h1>
      <p class="mt-1 text-muted-foreground">Here's your financial overview</p>
    </div>

    <!-- Overview Cards -->
    <OverviewCards />

    <!-- Charts Grid -->
    <div class="grid gap-6 lg:grid-cols-3">
      <div class="lg:col-span-2">
        <MonthlyChart />
      </div>
      <ExpenseBreakdown />
    </div>

    <!-- Recent Transactions -->
    <RecentTransactions />
  </div>
</template>

<script setup lang="ts">
import OverviewCards from '@/components/dashboard/OverviewCards.vue'
import MonthlyChart from '@/components/dashboard/MonthlyChart.vue'
import ExpenseBreakdown from '@/components/dashboard/ExpenseBreakdown.vue'
import RecentTransactions from '@/components/dashboard/RecentTransactions.vue'
</script>

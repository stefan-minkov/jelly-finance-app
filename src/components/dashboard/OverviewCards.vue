<template>
  <div class="grid gap-4 md:grid-cols-4">
    <OverviewCard
      title="Total Balance"
      value="$28,450.00"
      change="+12.5%"
      trend="up"
    >
      <template #icon>
        <DollarSign class="h-6 w-6" />
      </template>
    </OverviewCard>
    <OverviewCard
      title="Monthly Income"
      value="$5,200.00"
      change="+8.2%"
      trend="down"
    >
      <template #icon>
        <TrendingUp class="h-6 w-6" />
      </template>
    </OverviewCard>
    <OverviewCard
      title="Monthly Expenses"
      value="$2,850.00"
      change="-15.3%"
      trend="down"
    >
      <template #icon>
        <ArrowDownLeft class="h-6 w-6" />
      </template>
    </OverviewCard>
    <OverviewCard
      title="Savings Rate"
      value="45.2%"
      change="+3.1%"
      trend="up"
    >
      <template #icon>
        <TrendingUp class="h-6 w-6" />
      </template>
    </OverviewCard>
  </div>
</template>

<script setup lang="ts">
import { ArrowUpRight, ArrowDownLeft, DollarSign, TrendingUp } from 'lucide-vue-next'
import OverviewCard from '@/components/dashboard/OverviewCard.vue'
</script>

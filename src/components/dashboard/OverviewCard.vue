<template>
  <Card class="p-6">
    <div class="flex items-start justify-between">
      <div>
        <p class="text-sm font-medium text-muted-foreground">{{ title }}</p>
        <p class="mt-2 text-2xl font-bold text-foreground">{{ value }}</p>
      </div>
      <div class="rounded-lg bg-primary/10 p-3 text-primary">
        <slot name="icon" />
      </div>
    </div>
    <div class="mt-4 flex items-center gap-1">
      <ArrowUpRight v-if="trend === 'up'" class="h-4 w-4 text-destructive" />
      <ArrowDownLeft v-else class="h-4 w-4 text-primary" />
      <span :class="`text-sm font-medium ${trend === 'up' ? 'text-destructive' : 'text-primary'}`">
        {{ change }}
      </span>
      <span class="text-sm text-muted-foreground">from last month</span>
    </div>
  </Card>
</template>

<script setup lang="ts">
import { ArrowUpRight, ArrowDownLeft } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'
import type { TrendDirection } from '@/lib/types/common'

interface Props {
  title: string
  value: string
  change: string
  trend: TrendDirection
}

defineProps<Props>()
</script>

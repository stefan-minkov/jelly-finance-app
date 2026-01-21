<template>
  <Card class="p-6">
    <div class="flex items-center justify-between">
      <h3 class="text-lg font-semibold text-foreground">Recent Transactions</h3>
      <router-link to="/transactions" class="text-sm font-medium text-primary hover:underline">
        View All
      </router-link>
    </div>

    <div class="mt-6 space-y-4">
      <div
        v-for="transaction in transactions"
        :key="transaction.id"
        class="flex items-center justify-between border-b border-border pb-4 last:border-0"
      >
        <div class="flex items-center gap-4">
          <div class="rounded-lg bg-muted p-2 text-muted-foreground">
            <component :is="transaction.icon" class="h-4 w-4" />
          </div>
          <div>
            <p class="font-medium text-foreground">{{ transaction.description }}</p>
            <p class="text-sm text-muted-foreground">{{ transaction.category }}</p>
          </div>
        </div>
        <div class="text-right">
          <p :class="`font-semibold ${transaction.type === 'income' ? 'text-primary' : 'text-destructive'}`">
            {{ transaction.type === 'income' ? '+' : '-' }}{{ transaction.amount }}
          </p>
          <p class="text-sm text-muted-foreground">{{ transaction.date }}</p>
        </div>
      </div>
    </div>
  </Card>
</template>

<script setup lang="ts">
import { Coffee, ShoppingCart, Zap, ArrowUpRight, ArrowDownLeft } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'
import type { TransactionDisplay } from '@/lib/types/models/transaction'

const transactions: TransactionDisplay[] = [
  {
    id: '1',
    description: 'Starbucks Coffee',
    category: 'Food & Dining',
    amount: '$5.45',
    type: 'expense',
    date: 'Today',
    icon: Coffee,
  },
  {
    id: '2',
    description: 'Amazon Purchase',
    category: 'Shopping',
    amount: '$89.99',
    type: 'expense',
    date: 'Yesterday',
    icon: ShoppingCart,
  },
  {
    id: '3',
    description: 'Salary Deposit',
    category: 'Income',
    amount: '+$5,200.00',
    type: 'income',
    date: '3 days ago',
    icon: ArrowDownLeft,
  },
  {
    id: '4',
    description: 'Electric Bill',
    category: 'Utilities',
    amount: '$145.00',
    type: 'expense',
    date: '1 week ago',
    icon: Zap,
  },
  {
    id: '5',
    description: 'Netflix Subscription',
    category: 'Entertainment',
    amount: '$15.99',
    type: 'expense',
    date: '1 week ago',
    icon: ArrowUpRight,
  },
]
</script>

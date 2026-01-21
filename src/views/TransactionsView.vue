<template>
  <div class="space-y-6 p-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-foreground">Transactions</h1>
        <p class="mt-1 text-muted-foreground">Manage and track all your transactions</p>
      </div>
      <Button class="gap-2">
        <Plus class="h-4 w-4" />
        Add Transaction
      </Button>
    </div>

    <!-- Placeholder for filters and table -->
    <Card class="p-6">
      <p class="text-muted-foreground">Transaction filters and table will be implemented here</p>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { Plus } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
</script>

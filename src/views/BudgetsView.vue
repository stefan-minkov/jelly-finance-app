<template>
  <div class="space-y-6 p-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-foreground">Budgets & Goals</h1>
        <p class="mt-1 text-muted-foreground">Create and track your financial targets</p>
      </div>
      <Button class="gap-2">
        <Plus class="h-4 w-4" />
        Add Budget
      </Button>
    </div>

    <!-- Placeholder content -->
    <Card class="p-6">
      <p class="text-muted-foreground">Budget and goal management will be implemented here</p>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { Plus } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
</script>

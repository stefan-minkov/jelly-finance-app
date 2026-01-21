<template>
  <div class="space-y-6 p-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-foreground">Accounts</h1>
        <p class="mt-1 text-muted-foreground">Manage your financial accounts</p>
      </div>
      <Button class="gap-2">
        <Plus class="h-4 w-4" />
        Add Account
      </Button>
    </div>

    <!-- Accounts Grid -->
    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Card class="p-6">
        <h3 class="font-semibold">Main Checking</h3>
        <p class="mt-2 text-2xl font-bold">$8,450.00</p>
        <p class="mt-1 text-sm text-muted-foreground">****7890</p>
      </Card>
      <Card class="p-6">
        <h3 class="font-semibold">Emergency Fund</h3>
        <p class="mt-2 text-2xl font-bold">$15,250.00</p>
        <p class="mt-1 text-sm text-muted-foreground">****4321</p>
      </Card>
      <Card class="p-6">
        <h3 class="font-semibold">Credit Card</h3>
        <p class="mt-2 text-2xl font-bold">$2,340.00</p>
        <p class="mt-1 text-sm text-muted-foreground">****1234</p>
      </Card>
      <Card class="p-6">
        <h3 class="font-semibold">Investment Account</h3>
        <p class="mt-2 text-2xl font-bold">$45,600.00</p>
        <p class="mt-1 text-sm text-muted-foreground">****8765</p>
      </Card>
    </div>

    <!-- Summary -->
    <Card class="p-6">
      <h3 class="text-lg font-semibold text-foreground">Account Summary</h3>
      <div class="mt-4 grid gap-6 md:grid-cols-2">
        <div>
          <p class="text-sm text-muted-foreground">Total Balance</p>
          <p class="mt-1 text-2xl font-bold text-foreground">$71,640</p>
        </div>
        <div>
          <p class="text-sm text-muted-foreground">Accounts</p>
          <p class="mt-1 text-2xl font-bold text-foreground">4</p>
        </div>
      </div>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { Plus } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
</script>

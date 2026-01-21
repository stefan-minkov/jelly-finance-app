<template>
  <header class="sticky top-0 z-30 border-b border-border bg-card">
    <div class="flex h-16 items-center justify-between px-6">
      <div class="flex flex-1 items-center gap-4">
        <div class="relative flex flex-1 max-w-sm">
          <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search transactions..." class="pl-10" />
        </div>
      </div>

      <div class="flex items-center gap-4">
        <Button variant="ghost" size="icon">
          <Bell class="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon">
          <User class="h-5 w-5" />
        </Button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { Bell, Search, User } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
</script>

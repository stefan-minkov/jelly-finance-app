<template>
  <aside class="fixed left-0 top-0 z-40 h-screen w-64 border-r border-sidebar-border bg-sidebar">
    <!-- Logo Section -->
    <div class="flex h-16 items-center justify-between border-b border-sidebar-border px-6">
      <div class="flex items-center gap-2">
        <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
          <Wallet class="h-5 w-5 text-sidebar-primary-foreground" />
        </div>
        <span class="font-bold text-sidebar-foreground">Finance</span>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 space-y-1 px-3 py-6">
      <router-link
        v-for="item in NAV_ITEMS"
        :key="item.href"
        :to="item.href"
        :class="cn(
          'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
          isActive(item.href)
            ? 'bg-sidebar-accent text-sidebar-accent-foreground'
            : 'text-sidebar-foreground hover:bg-sidebar-accent/10',
        )"
      >
        <component :is="item.icon" class="h-5 w-5" />
        {{ item.label }}
      </router-link>
    </nav>

    <!-- Footer -->
    <div class="border-t border-sidebar-border p-4">
      <router-link
        to="/settings"
        class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent/10"
      >
        <Settings class="h-5 w-5" />
        Settings
      </router-link>
      <button
        class="mt-2 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-destructive/10"
      >
        <LogOut class="h-5 w-5" />
        Logout
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { Settings, LogOut, Wallet } from 'lucide-vue-next'
import { cn } from '@/lib/utils'
import { NAV_ITEMS } from '@/lib/constants'

const route = useRoute()

function isActive(href: string) {
  return route.path === href
}
</script>

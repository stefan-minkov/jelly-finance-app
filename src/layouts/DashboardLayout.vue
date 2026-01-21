<template>
  <div class="flex min-h-screen bg-background">
    <Sidebar />
    <div class="ml-64 flex flex-1 flex-col">
      <TopNav />
      <main class="flex-1 overflow-auto bg-background">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import Sidebar from '@/components/layout/Sidebar.vue'
import TopNav from '@/components/layout/TopNav.vue'
</script>

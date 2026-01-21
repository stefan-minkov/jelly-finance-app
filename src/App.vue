<template>
  <ThemeProvider>
    <RouterView />
  </ThemeProvider>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import ThemeProvider from '@/components/layout/ThemeProvider.vue'
</script>

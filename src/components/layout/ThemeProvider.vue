<template>
  <div :class="themeClass">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

const theme = ref<'light' | 'dark' | 'system'>('system')
const themeClass = ref('')

function getSystemTheme(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function updateTheme() {
  const effectiveTheme = theme.value === 'system' ? getSystemTheme() : theme.value
  const html = document.documentElement
  
  if (effectiveTheme === 'dark') {
    html.classList.add('dark')
    themeClass.value = 'dark'
  } else {
    html.classList.remove('dark')
    themeClass.value = ''
  }
}

onMounted(() => {
  const stored = localStorage.getItem('theme') as 'light' | 'dark' | 'system' | null
  if (stored) {
    theme.value = stored
  }
  updateTheme()
  
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  mediaQuery.addEventListener('change', updateTheme)
})

watch(theme, () => {
  localStorage.setItem('theme', theme.value)
  updateTheme()
})
</script>

import { createRouter, createWebHistory } from 'vue-router'
import DashboardLayout from '@/layouts/DashboardLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/dashboard',
    },
    {
      path: '/dashboard',
      component: DashboardLayout,
      children: [
        {
          path: '',
          name: 'dashboard',
          component: () => import('@/views/DashboardView.vue'),
        },
      ],
    },
    {
      path: '/transactions',
      component: DashboardLayout,
      children: [
        {
          path: '',
          name: 'transactions',
          component: () => import('@/views/TransactionsView.vue'),
        },
      ],
    },
    {
      path: '/accounts',
      component: DashboardLayout,
      children: [
        {
          path: '',
          name: 'accounts',
          component: () => import('@/views/AccountsView.vue'),
        },
      ],
    },
    {
      path: '/budgets',
      component: DashboardLayout,
      children: [
        {
          path: '',
          name: 'budgets',
          component: () => import('@/views/BudgetsView.vue'),
        },
      ],
    },
    {
      path: '/categories',
      component: DashboardLayout,
      children: [
        {
          path: '',
          name: 'categories',
          component: () => import('@/views/CategoriesView.vue'),
        },
      ],
    },
    {
      path: '/analytics',
      component: DashboardLayout,
      children: [
        {
          path: '',
          name: 'analytics',
          component: () => import('@/views/AnalyticsView.vue'),
        },
      ],
    },
    {
      path: '/settings',
      component: DashboardLayout,
      children: [
        {
          path: '',
          name: 'settings',
          component: () => import('@/views/SettingsView.vue'),
        },
      ],
    },
  ],
})

export default router

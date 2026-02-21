import homePage from '@/pages/homePage.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: homePage,
      name: 'home'
    }
  ],
})

export default router

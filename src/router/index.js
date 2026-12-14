import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/pages/Home.vue'
import Tarefas from '@/components/modalAddTask.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/home',
      component: Home,
    },
  ],
})

export default router

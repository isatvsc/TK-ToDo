import { createRouter, createWebHistory } from 'vue-router'

import Inicio from '@/pages/Home.vue'
import Tarefas from '@/components/listTasks.vue'
import Sobre from '@/pages/About.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      component: Inicio,
    },
    {
      path: '/tasks',
      component: Tarefas,
    },
    {
      path: '/about',
      component: Sobre,
    },
  ],
})

export default router

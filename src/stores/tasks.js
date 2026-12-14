// stores/counter.js
import { defineStore } from 'pinia'

export const useTaskStore = defineStore('counter', {
  state: () => {
    items: [
      { text: 'Início', icon: 'home-4-fill', to: '/home' },
      { text: 'Tarefas', icon: 'list-check-3-', to: '/task' },
      { text: 'Sobre', icon: 'code-s-slash-fill', to: '/about' },
    ]
  },

  actions: {
    addTask() {},
  },
})

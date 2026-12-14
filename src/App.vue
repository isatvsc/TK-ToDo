<script setup>
import {
  PlatformLayout,
  Tabs,
  Timeline,
  TextInput,
  Sidebar,
  Icon,
  ContentLabel,
} from '@tk2000cs/tk-ds-vue'
import Lista from '@/components/listTasks.vue'
import Edit from '@/components/editTask.vue'
import TelaInicial from '@/components/inicialScreen.vue'
import { ref } from 'vue'

const valor = ref('')
const items = [
  { label: 'Início', icon: 'home-4-fill', to: '/' },
  { label: 'Tarefas', icon: 'list-check-3', to: '/home' },
  { label: 'Sobre', icon: 'code-s-slash-fill', to: '/about' },
]
</script>

<template>
  <main>
    <PlatformLayout
      class="h-96 h-96 overflow-hidden border border-stroke-soft-200"
      fill
      variant="flush"
    >
      <template #header>
        <div class="p-3 flex bg-[#122368]">
          <ContentLabel
            class="cursor-pointer"
            icon="user"
            title="Sophia Williams"
            description="sophiaw@gmail.com"
          />
        </div>
      </template>

      <template #sidebar>
        {{ valor }}
        <Tabs class="p-5" v-model="valor" :items="items" orientation="vertical" />
      </template>

      <template #default>
        <Lista></Lista>
        <!-- <TelaInicial></TelaInicial> -->
      </template>
    </PlatformLayout>

    <router-view></router-view>
  </main>
</template>

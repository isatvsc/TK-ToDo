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
import { useRouter } from 'vue-router'
import { ref, watch } from 'vue'

const valor = ref('')
const router = useRouter()
const items = [
  { label: 'Início', icon: 'home-4-fill', value: '/' },
  { label: 'Tarefas', icon: 'list-check-3', value: '/tasks' },
  { label: 'Sobre', icon: 'code-s-slash-fill', value: '/about' },
]
watch(
  () => valor.value,
  (endereco) => {
    router.push(endereco)
  },
)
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
        <Tabs class="p-5" v-model="valor" :items="items" orientation="vertical" nav-only />
      </template>

      <template #default>
        <router-view></router-view>
      </template>
    </PlatformLayout>
  </main>
</template>

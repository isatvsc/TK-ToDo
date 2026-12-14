<!-- TAREFAS -->

<script setup>
import { Carousel } from '@tk2000cs/tk-ds-vue'
import { ref } from 'vue'

const valor = ref('')
const items = ref([
  {
    title: 'Seja bem-vindo(a) à sua Lista de Tarefas',
    text: 'Aproveite todas as funcionalidades oferecidas pela aplicação',
  },
  {
    title: 'Gerencie suas atividades',
    text: 'Crie tarefas, Gerencie seu tempo, Organize sua rotina.',
  },
  { title: 'Tenha o melhor em suas mãos', text: 'Gratúito, Rápido, Fácil, Intuitivo' },
])
</script>
<template>
  <div class="flex justify-center items-center h-screen">
    <Carousel
      v-model="valor"
      :items="items"
      class="h-64 rounded-16 text-center w-full"
      :interval="5000"
      hide-pause
    >
      <template #slide="{ item }">
        <h3 class="font-bold p-2">{{ item.title }}</h3>
        <p>{{ item.text }}</p>
      </template>
    </Carousel>
  </div>
</template>

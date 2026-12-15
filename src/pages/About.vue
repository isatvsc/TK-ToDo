<script setup>
import { Card } from '@tk2000cs/tk-ds-vue'

const tecnologias = [
  {
    nome: 'Vue 3',
    descricao:
      'Framework principal do projeto. Usamos a Composition API com <script setup>, ref, computed e watch para controlar o estado da aplicação.',
  },
  {
    nome: 'TK Design System',
    descricao:
      'Biblioteca de componentes da TK2000 (@tk2000cs/tk-ds-vue): tabela, modais, menus, botões, campos de texto e este card.',
  },
  {
    nome: 'Tailwind CSS',
    descricao:
      'Classes utilitárias de estilo usadas direto no HTML, como espaçamentos, alinhamentos e cores.',
  },
]
</script>

<template>
  <div class="p-6">
    <h2 class="text-lg font-bold text-center">Sobre o projeto</h2>
    <p class="pt-2 opacity-70">Tecnologias Utilizadas:</p>

    <div class="grid gap-4 pt-6 sm:grid-cols-2 lg:grid-cols-3">
      <Card
        v-for="tec in tecnologias"
        :key="tec.nome"
        hover="lift"
        enter="fade"
        interactive
        class="hover:bg-[#ce5e12]!"
      >
        <h3 class="font-bold">{{ tec.nome }}</h3>
        <p class="pt-2 text-sm opacity-80">{{ tec.descricao }}</p>
      </Card>
    </div>
  </div>
</template>

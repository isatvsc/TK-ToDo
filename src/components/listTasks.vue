<script setup>
import { DataTable, Dropdown, Button, Icon } from '@tk2000cs/tk-ds-vue'
import Modal from '@/components/modalAddTask.vue'
import EditTask from './editTask.vue'
import { ref } from 'vue'

const ordenacao = ref(null)
const selecionadas = ref([])
const modalEditar = ref(false)
const modalCriar = ref(false)
const tarefaEditando = ref(null)

const linhas = ref([
  { id: 1, titulo: 'Estudar Vue', descricao: 'Aprender a usar TK Design System' },
  { id: 2, titulo: 'Ir a Escola', descricao: 'Ir a escola às 13:00h' },
  { id: 3, titulo: 'Chegar em casa', descricao: 'Chegar em casa às 17:00h' },
])
const colunas = ref([
  { key: 'titulo', label: 'Título' },
  { key: 'descricao', label: 'Descrição' },
  { key: 'acoes', label: 'Ações' },
])

const opcoes = ref([
  { label: 'Editar', value: 'editar' },
  { label: 'Excluir', value: 'excluir' },
])

const atualizarTask = (ficha) => {
  const tarefa = linhas.value.find((t) => t.id === ficha.id)

  if (tarefa) {
    tarefa.titulo = ficha.titulo
    tarefa.descricao = ficha.descricao
  }
}

const criarTask = (ficha) => {
  const idNovo = Date.now()
  const novaTarefa = { id: idNovo, titulo: ficha.titulo, descricao: ficha.descricao }
  linhas.value.push(novaTarefa)
}

const escolherOpcao = (opcao, tarefa) => {
  const valor = opcao?.value ?? opcao
  if (valor === 'editar') {
    tarefaEditando.value = tarefa
    // modalEditar.value = true
    setTimeout(() => {
      modalEditar.value = true
    }, 100)
  } else if (valor === 'excluir') {
    linhas.value = linhas.value.filter((t) => t.id !== tarefa.id)
  }
}
</script>
<template>
  <div>
    <div>
      <Button variant="stroke" tone="neutral" @click="modalCriar = true">
        <Icon name="add-line"></Icon>
      </Button>
    </div>

    <div class="pt-10">
      <DataTable
        :sort="ordenacao"
        :selected="selecionadas"
        :columns="colunas"
        :rows="linhas"
        row-key="id"
        variant="rounded"
        selectable
        :min-width="420"
      >
        <template #cell-acoes="{ row }">
          <Dropdown :items="opcoes" @select="(op) => escolherOpcao(op, row)">
            <template #trigger
              ><Button variant="ghost" tone="neutral"><Icon name="more-vertical"></Icon></Button
            ></template>
          </Dropdown>
        </template>
      </DataTable>
    </div>
    <Modal :open="modalCriar" @update:open="modalCriar = $event" @salvar="criarTask"> </Modal>
    <EditTask
      :open="modalEditar"
      @update:open="modalEditar = $event"
      :item="tarefaEditando"
      @salvar="atualizarTask"
    ></EditTask>
  </div>
</template>

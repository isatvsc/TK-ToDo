<script setup>
import { DataTable, Dropdown, Button, Icon, Modal, TextInput } from '@tk2000cs/tk-ds-vue'
import AddTask from '@/components/modalAddTask.vue'
import EditTask from './editTask.vue'
import { ref, watch, computed, onMounted } from 'vue'

const ler = (chave, padrao) => {
  try {
    const guardado = localStorage.getItem(chave)
    return guardado ? JSON.parse(guardado) : padrao
  } catch {
    return padrao
  }
}

const linhas = ref(
  ler('tasks', []).map((t) => ({ ...t, id: String(t.id), concluida: t.concluida ?? false })),
)
const idsExistentes = linhas.value.map((t) => t.id)
const selecionadas = ref(
  ler('selecionadas', [])
    .map(String)
    .filter((id) => idsExistentes.includes(id)),
)

watch(linhas, () => localStorage.setItem('tasks', JSON.stringify(linhas.value)), { deep: true })
watch(
  selecionadas,
  () => localStorage.setItem('selecionadas', JSON.stringify(selecionadas.value)),
  {
    deep: true,
  },
)

const pronto = ref(false)
onMounted(() => setTimeout(() => (pronto.value = true), 300))
const mudouSelecao = (novo) => {
  if (!pronto.value && novo.length === 0) return
  selecionadas.value = novo.map(String)
}

const ordenacao = ref(null)
const busca = ref('')
const modalCriar = ref(false)
const modalEditar = ref(false)
const modalExcluir = ref(false)
const excluirVarias = ref(false)
const tarefaEditando = ref(null)
const tarefaExcluindo = ref(null)

const colunas = ref([
  { key: 'concluida', label: 'Feita' },
  { key: 'titulo', label: 'Título' },
  { key: 'descricao', label: 'Descrição' },
  { key: 'criadaEm', label: 'Criada em' },
  { key: 'acoes', label: 'Ações' },
])

const opcoes = ref([
  { label: 'Editar', value: 'editar' },
  { label: 'Excluir', value: 'excluir' },
])

const linhasFiltradas = computed(() => {
  const texto = busca.value.trim().toLowerCase()
  if (!texto) return linhas.value
  return linhas.value.filter(
    (t) => t.titulo.toLowerCase().includes(texto) || t.descricao.toLowerCase().includes(texto),
  )
})
const totalConcluidas = computed(() => linhas.value.filter((t) => t.concluida).length)

const textoExclusao = computed(() =>
  excluirVarias.value
    ? `Deseja mesmo excluir ${selecionadas.value.length} tarefa(s)? Isso não pode ser desfeito.`
    : `Deseja mesmo excluir "${tarefaExcluindo.value?.titulo ?? ''}"? Isso não pode ser desfeito.`,
)

const formatarData = (iso) => (iso ? new Date(iso).toLocaleDateString('pt-BR') : '-')

const criarTask = (ficha) => {
  linhas.value.push({
    id: String(Date.now()),
    titulo: ficha.titulo,
    descricao: ficha.descricao,
    concluida: false,
    criadaEm: new Date().toISOString(),
  })
}

const atualizarTask = (ficha) => {
  const tarefa = linhas.value.find((t) => t.id === String(ficha.id))
  if (tarefa) {
    tarefa.titulo = ficha.titulo
    tarefa.descricao = ficha.descricao
  }
}

const alternarConcluida = (row) => {
  const tarefa = linhas.value.find((t) => t.id === row.id)
  if (tarefa) tarefa.concluida = !tarefa.concluida
}

const confirmarExclusao = () => {
  if (excluirVarias.value) {
    const ids = selecionadas.value.map(String)
    linhas.value = linhas.value.filter((t) => !ids.includes(t.id))
    selecionadas.value = []
  } else {
    const id = tarefaExcluindo.value.id
    linhas.value = linhas.value.filter((t) => t.id !== id)
    selecionadas.value = selecionadas.value.filter((s) => s !== id)
  }
  modalExcluir.value = false
}

const abrirExcluirVarias = () => {
  excluirVarias.value = true
  modalExcluir.value = true
}

const escolherOpcao = (opcao, tarefa) => {
  const valor = opcao?.value ?? opcao
  if (valor === 'editar') {
    tarefaEditando.value = tarefa
    setTimeout(() => (modalEditar.value = true), 100)
  } else if (valor === 'excluir') {
    tarefaExcluindo.value = tarefa
    excluirVarias.value = false
    setTimeout(() => (modalExcluir.value = true), 100)
  }
}
</script>

<template>
  <div>
    <div class="flex items-center gap-3 flex-wrap">
      <Button variant="stroke" tone="neutral" @click="modalCriar = true">
        <Icon name="add-line"></Icon>
      </Button>

      <div class="flex-1 min-w-48">
        <TextInput v-model="busca" placeholder="Buscar tarefa..." />
      </div>

      <Button
        v-if="selecionadas.length > 0"
        variant="lighter"
        tone="neutral"
        size="xs"
        @click="abrirExcluirVarias()"
      >
        Excluir selecionadas ({{ selecionadas.length }})
      </Button>
    </div>

    <p class="pt-4 text-sm opacity-70">
      {{ linhas.length }} tarefa(s) · {{ totalConcluidas }} concluída(s)
    </p>

    <div class="pt-4">
      <DataTable
        :sort="ordenacao"
        :selected="selecionadas"
        @update:selected="mudouSelecao"
        :columns="colunas"
        :rows="linhasFiltradas"
        row-key="id"
        variant="rounded"
        selectable
        :min-width="420"
      >
        <template #cell-concluida="{ row }">
          <input type="checkbox" :checked="row.concluida" @change="alternarConcluida(row)" />
        </template>

        <template #cell-titulo="{ row }">
          <span :class="{ 'line-through opacity-50': row.concluida }">{{ row.titulo }}</span>
        </template>

        <template #cell-criadaEm="{ row }">
          {{ formatarData(row.criadaEm) }}
        </template>

        <template #cell-acoes="{ row }">
          <Dropdown :items="opcoes" @select="(op) => escolherOpcao(op, row)">
            <template #trigger>
              <Button variant="ghost" tone="neutral"><Icon name="more-vertical"></Icon></Button>
            </template>
          </Dropdown>
        </template>
      </DataTable>

      <p v-if="linhas.length === 0" class="pt-6 text-center opacity-60">
        Nenhuma tarefa ainda. Clique no "+" para criar a primeira.
      </p>
      <p v-else-if="linhasFiltradas.length === 0" class="pt-6 text-center opacity-60">
        Nenhuma tarefa encontrada para essa busca.
      </p>
    </div>

    <AddTask :open="modalCriar" @update:open="modalCriar = $event" @salvar="criarTask"></AddTask>

    <EditTask
      :open="modalEditar"
      @update:open="modalEditar = $event"
      :item="tarefaEditando"
      @salvar="atualizarTask"
    ></EditTask>

    <Modal
      title="Excluir tarefa?"
      :description="textoExclusao"
      status="warning"
      size="sm"
      :open="modalExcluir"
      @update:open="modalExcluir = $event"
    >
      <template #footer>
        <Button variant="lighter" tone="neutral" size="xs" @click="modalExcluir = false">
          Cancelar
        </Button>
        <Button size="xs" @click="confirmarExclusao()">Excluir</Button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { TextInput, Modal, Button } from '@tk2000cs/tk-ds-vue'
import { ref, watch } from 'vue'

const props = defineProps({
  open: Boolean,
})
const emit = defineEmits(['salvar', 'update:open'])

const titulo = ref('')
const descricao = ref('')
const erro = ref(false)

watch(
  () => props.open,
  (aberto) => {
    if (!aberto) {
      titulo.value = ''
      descricao.value = ''
      erro.value = false
    }
  },
)

const salvarCriar = () => {
  if (!titulo.value.trim()) {
    erro.value = true
    return
  }
  emit('salvar', { titulo: titulo.value.trim(), descricao: descricao.value.trim() })
  emit('update:open', false)
}
</script>

<template>
  <div>
    <Modal
      title="Criar tarefa"
      size="md"
      hide-close
      :open="open"
      @update:open="emit('update:open', $event)"
    >
      <div>
        <TextInput
          v-model="titulo"
          placeholder="adicione seu título.."
          :maxlength="120"
          required
          label="Adicionar título"
        />
        <p v-if="erro" class="pt-2 text-sm text-red-500">O título é obrigatório.</p>
      </div>
      <div>
        <TextInput
          class="pt-5"
          v-model="descricao"
          placeholder="adicione sua descrição.."
          :maxlength="120"
          label="Adicionar descrição"
        />
      </div>
      <template #footer>
        <Button variant="lighter" tone="neutral" size="xs" @click="emit('update:open', false)">
          Cancelar
        </Button>
        <Button size="xs" @click="salvarCriar()">Salvar alterações</Button>
      </template>
    </Modal>
  </div>
</template>

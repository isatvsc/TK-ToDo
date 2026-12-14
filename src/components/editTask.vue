<script setup>
import { Modal, Button, TextInput } from '@tk2000cs/tk-ds-vue'
import { ref, watch } from 'vue'

const props = defineProps({
  item: Object,
  open: Boolean,
})
const emit = defineEmits(['salvar', 'update:open'])

const titulo = ref('')
const descricao = ref('')
const erro = ref(false)

watch(
  () => props.open,
  (aberto) => {
    if (aberto) {
      titulo.value = props.item?.titulo ?? ''
      descricao.value = props.item?.descricao ?? ''
      erro.value = false
    }
  },
)

const salvarEdit = () => {
  if (!titulo.value.trim()) {
    erro.value = true
    return
  }
  emit('salvar', {
    id: props.item.id,
    titulo: titulo.value.trim(),
    descricao: descricao.value.trim(),
  })
  emit('update:open', false)
}
</script>

<template>
  <div>
    <Modal
      title="Editar tarefa"
      hide-close
      size="md"
      :open="open"
      @update:open="emit('update:open', $event)"
    >
      <div>
        <TextInput v-model="titulo" :maxlength="120" required label="Editar título" />
        <p v-if="erro" class="pt-2 text-sm text-red-500">O título é obrigatório.</p>
      </div>
      <div>
        <TextInput class="pt-5" v-model="descricao" :maxlength="120" label="Editar descrição" />
      </div>
      <template #footer>
        <Button variant="lighter" tone="neutral" size="xs" @click="emit('update:open', false)">
          Cancelar
        </Button>
        <Button size="xs" @click="salvarEdit()">Salvar alterações</Button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { Modal, Button, TextInput } from '@tk2000cs/tk-ds-vue'
import { ref, watch } from 'vue'

const props = defineProps({
  open: Boolean,
  item: Object,
})
const titulo = ref('')
const descricao = ref('')
watch(
  () => props.item,
  (nova) => {
    titulo.value = nova?.titulo ?? ''
    descricao.value = nova?.descricao ?? ''
  },
  { immediate: true },
)

const emit = defineEmits(['salvar', 'update:open'])
const salvarEdit = () => {
  ;(emit('salvar', { id: props.item.id, titulo: titulo.value, descricao: descricao.value }),
    emit('update:open', false))
}
</script>

<template>
  <div>
    <Modal
      title="Editar tarefas?"
      hide-close
      :open="open"
      size="md"
      @update:open="emit('update:open', $event)"
    >
      <!-- <template #trigger><Button variant="stroke" tone="neutral"></Button></template> -->
      <div>
        <TextInput v-model="titulo" :maxlength="120" required label="Editar título" />
      </div>
      <div>
        <TextInput
          class="pt-5"
          v-model="descricao"
          :maxlength="120"
          required
          label="Editar descrição"
        />
      </div>
      <template #footer>
        <Button variant="lighter" tone="neutral" size="xs" @click="emit('update:open', false)"
          >Cancelar</Button
        >
        <Button size="xs" @click="salvarEdit()">Salvar alterações</Button>
      </template>
    </Modal>
  </div>
</template>

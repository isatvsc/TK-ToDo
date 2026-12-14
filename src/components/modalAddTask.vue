<script setup>
import { TextInput, Modal, Button, Icon } from '@tk2000cs/tk-ds-vue'
import { ref, watch } from 'vue'

const props = defineProps({
  open: Boolean,
})
const emit = defineEmits(['salvar', 'update:open'])
const titulo = ref('')
const descricao = ref('')

const salvarCriar = () => {
  emit('salvar', { titulo: titulo.value, descricao: descricao.value })
  titulo.value = ''
  descricao.value = ''
  emit('update:open', false)
}

watch(
  () => props.open,
  (aberto) => {
    if (!aberto) {
      titulo.value = ''
      descricao.value = ''
    }
  },
)
</script>
<template>
  <div>
    <Modal
      title="Criar tarefa"
      size="md"
      :open="open"
      @update:open="emit('update:open', $event)"
      hide-close
    >
      <!-- <template #trigger>
        <Button variant="stroke" tone="neutral">
          <Icon name="add-line"></Icon>
        </Button>
      </template> -->
      <div>
        <TextInput
          v-model="titulo"
          placeholder="adicione seu título.."
          :maxlength="120"
          required
          label="Adicionar título"
        />
      </div>
      <div>
        <TextInput
          class="pt-5"
          v-model="descricao"
          placeholder="adicione sua descrição.."
          :maxlength="120"
          required
          label="Adicionar descrição"
        />
      </div>
      <template #footer>
        <Button variant="lighter" tone="neutral" size="xs" @click="emit('update:open', false)"
          >Cancelar</Button
        >
        <Button size="xs" @click="salvarCriar()">Salvar alterações</Button>
      </template>
    </Modal>
  </div>
</template>

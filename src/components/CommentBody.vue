<template>
  <div>
    <p class="text-sm text-gray-600">
      por {{ comment.author?.name || 'Borrado' }} - {{ formatDate(comment.created_at) }}
      <span v-if="wasEdited" class="italic">(editado)</span>
    </p>

    <form v-if="editing" @submit.prevent="$emit('save')" class="mt-2 space-y-2">
      <textarea
        :value="editText"
        @input="$emit('update:editText', $event.target.value)"
        rows="3"
        maxlength="1000"
        class="w-full px-4 py-2 border-2 border-ink rounded focus:outline-none focus:border-gold"
        aria-label="Editar comentario"
      ></textarea>
      <div class="flex gap-2">
        <button type="submit" class="bg-ink text-paper px-4 py-1 rounded hover:opacity-90 text-sm" :disabled="busy">Guardar</button>
        <button type="button" @click="$emit('cancel')" class="px-4 py-1 rounded border border-ink text-sm">Cancelar</button>
      </div>
    </form>
    <p v-else class="whitespace-pre-line">{{ comment.content }}</p>

    <div v-if="isOwn && !editing" class="flex gap-4 mt-1">
      <button @click="$emit('edit')" class="text-sm text-gray-600 hover:text-gold hover:underline">Editar</button>
      <button @click="$emit('delete')" class="text-sm text-red-600 hover:underline" :disabled="busy">Eliminar</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { formatDate } from '@/utils/format.js'

const props = defineProps({
  comment: { type: Object, required: true },
  isOwn: { type: Boolean, default: false },
  editing: { type: Boolean, default: false },
  busy: { type: Boolean, default: false },
  editText: { type: String, default: '' }
})

defineEmits(['edit', 'cancel', 'save', 'delete', 'update:editText'])

const wasEdited = computed(() =>
  props.comment.updated_at && props.comment.created_at &&
  new Date(props.comment.updated_at) - new Date(props.comment.created_at) > 1000
)
</script>

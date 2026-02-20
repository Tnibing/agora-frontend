<template>
  <div class="container mx-auto px-4 py-8">
    <div v-if="loading" class="text-center py-8">Cargando noticia...</div>
    <div v-if="error" class="text-center py-8 text-red-600">{{ error }}</div>
    <article v-else-if="noticia" class="max-w-3xl mx-auto">
      <h1 class="text-4xl font-bold uppercase mb-4">{{ noticia.title }}</h1>
      <p class="text-sm uppercase text-gray-600 mb-2">por {{ noticia.user.name }}</p>
      <div v-if="noticia.tags && noticia.tags.length > 0" class="flex flex-wrap gap-2 mb-6">
        <span
          v-for="tag in noticia.tags"
          :key="tag.name"
          class="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white"
          :style="{ backgroundColor: tag.color }"
        >
          {{ tag.name }}
        </span>
      </div>
      <img v-if="noticia.mainImage" :src="noticia.mainImage" :alt="`Imagen principal de ${noticia.title}`" class="w-full h-auto rounded mb-6" />
      <div class="prose max-w-none text-justify mb-8" v-html="noticia.content"></div>
      <h2 class="text-2xl font-bold mb-4">Comentarios</h2>
      <div v-if="noticia.comments && noticia.comments.length > 0" class="space-y-6 mb-8">
        <div v-for="comment in noticia.comments" :key="comment.id" class="border-t border-ink pt-4">
          <p class="text-sm text-gray-600">por {{ comment.author.name }} - {{ formatDate(comment.created_at) }}</p>
          <p>{{ comment.content }}</p>
          <button v-if="isLoggedIn" @click="toggleReply(comment.id)" class="text-sm text-gold hover:underline mt-2">Responder</button>
          <form v-if="replyingTo === comment.id" @submit.prevent="addComment(comment.id)" class="mt-4 space-y-2">
            <textarea v-model="replyComment" rows="3" class="w-full px-4 py-2 border-2 border-ink rounded focus:outline-none focus:border-gold" placeholder="Escribe tu respuesta aquí..."></textarea>
            <p v-if="commentError" class="text-red-500 text-xs">{{ commentError }}</p>
            <button type="submit" class="bg-ink text-paper px-4 py-2 rounded hover:opacity-90" :disabled="commentLoading">Enviar Respuesta</button>
          </form>
          <!-- Respuestas -->
          <div v-if="comment.replies && comment.replies.length > 0" class="ml-8 mt-4 space-y-4 border-l-4 border-ink pl-4">
            <div v-for="reply in comment.replies" :key="reply.id">
              <p class="text-sm text-gray-600">por {{ reply.author.name }} - {{ formatDate(reply.created_at) }}</p>
              <p>{{ reply.content }}</p>
            </div>
          </div>
        </div>
      </div>
      <p v-else class="text-center text-gray-600 mb-8">No hay comentarios todavía.</p>
      <div v-if="isLoggedIn" class="mt-8">
        <h3 class="text-xl font-bold mb-4">Añadir Comentario</h3>
        <form @submit.prevent="addComment(null)" class="space-y-4">
          <textarea v-model="newComment" rows="4" class="w-full px-4 py-2 border-2 border-ink rounded focus:outline-none focus:border-gold" placeholder="Escribe tu comentario aquí..."></textarea>
          <p v-if="commentError" class="text-red-500 text-xs">{{ commentError }}</p>
          <button type="submit" class="bg-ink text-paper px-6 py-2 rounded hover:opacity-90" :disabled="commentLoading">Enviar Comentario</button>
        </form>
      </div>
      <p v-else class="text-center text-gray-600">Inicia sesión para añadir comentarios.</p>
    </article>
    <p v-else class="text-center text-gray-600">No se encontró la noticia.</p>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api.js'

const authStore = useAuthStore()
const isLoggedIn = computed(() => authStore.isLoggedIn)

const route = useRoute()
const noticia = ref(null)
const loading = ref(true)
const error = ref(null)
const id = ref(route.params.id)

const newComment = ref('')
const replyComment = ref('')
const commentLoading = ref(false)
const commentError = ref(null)
const replyingTo = ref(null)

async function fetchNoticia() {
  loading.value = true
  error.value = null
  try {
    const response = await api.get(`/articles/${id.value}`)
    noticia.value = response.data.article
  } catch (err) {
    error.value = err.response?.data?.message || 'Error al cargar la noticia'
  } finally {
    loading.value = false
  }
}

function formatDate(dateString) {
  if (!dateString) return 'Fecha no disponible'
  const date = new Date(dateString)
  return isNaN(date) ? 'Fecha inválida' : date.toLocaleDateString('es-ES')
}

function toggleReply(commentId) {
  replyingTo.value = replyingTo.value === commentId ? null : commentId
  replyComment.value = ''
}

async function addComment(parentId) {
  const content = parentId ? replyComment.value : newComment.value
  if (!content.trim()) {
    commentError.value = 'El comentario no puede estar vacío'
    return
  }

  commentLoading.value = true
  commentError.value = null

  try {
    const payload = {
      content: content,
      article_id: id.value,
      parent_id: parentId
    }
    await api.post('/comments', payload)
    await fetchNoticia()
    newComment.value = ''
    replyComment.value = ''
    replyingTo.value = null
  } catch (err) {
    commentError.value = err.response?.data?.message || 'Error al añadir comentario'
  } finally {
    commentLoading.value = false
  }
}

onMounted(() => {
  fetchNoticia()
})

watch(() => route.params.id, (newId) => {
  if (newId) {
    id.value = newId
    fetchNoticia()
  }
}, { immediate: true })
</script>

<style scoped>
</style>
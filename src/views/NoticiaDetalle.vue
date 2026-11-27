<template>
  <div class="container mx-auto px-4 py-8">
    <div v-if="loading" class="text-center py-8">Cargando noticia...</div>
    <div v-else-if="notFound" class="text-center py-8">
      <p class="text-gray-600 mb-6">No se encontró la noticia.</p>
      <RouterLink to="/" class="bg-ink text-paper px-6 py-3 rounded hover:opacity-90">Volver a la portada</RouterLink>
    </div>
    <div v-else-if="error" class="text-center py-8 text-red-600">{{ error }}</div>
    <article v-else-if="noticia" class="max-w-3xl mx-auto">
      <h1 class="text-4xl font-bold uppercase mb-4">{{ noticia.title }}</h1>
      <p class="text-sm uppercase text-gray-600 mb-2">
        por {{ authorName(noticia) }}<template v-if="noticia.created_at"> · {{ formatDate(noticia.created_at) }}</template>
      </p>
      <div v-if="noticia.tags && noticia.tags.length > 0" class="flex flex-wrap gap-2 mb-6">
        <RouterLink
          v-for="tag in noticia.tags"
          :key="tag.name"
          :to="{ name: 'TagView', params: { slug: tag.name } }"
          class="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white"
          :style="{ backgroundColor: tag.color }"
        >
          {{ tag.name }}
        </RouterLink>
      </div>
      <img v-if="noticia.mainImage" :src="noticia.mainImage" :alt="`Imagen principal de ${noticia.title}`" class="w-full h-auto rounded mb-6" />
      <!-- The API sanitizes this HTML (no scripts or event handlers). -->
      <div ref="contentEl" class="rich-text text-left md:text-justify mb-8" v-html="noticia.content"></div>

      <h2 class="text-2xl font-bold mb-4">Comentarios</h2>
      <p v-if="actionError" class="text-red-500 text-sm mb-4">{{ actionError }}</p>

      <div v-if="noticia.comments && noticia.comments.length > 0" class="space-y-6 mb-8">
        <div v-for="comment in noticia.comments" :key="comment.id" class="border-t border-ink pt-4">
          <CommentBody
            :comment="comment"
            :is-own="isOwn(comment)"
            :editing="editingId === comment.id"
            :busy="busy"
            v-model:edit-text="editText"
            @edit="startEdit(comment)"
            @cancel="editingId = null"
            @save="saveEdit(comment)"
            @delete="removeComment(comment)"
          />
          <button v-if="isLoggedIn && editingId !== comment.id" @click="toggleReply(comment.id)" class="text-sm text-gold hover:underline mt-2">Responder</button>
          <form v-if="replyingTo === comment.id" @submit.prevent="addComment(comment.id)" class="mt-4 space-y-2">
            <textarea v-model="replyComment" rows="3" maxlength="1000" class="w-full px-4 py-2 border-2 border-ink rounded focus:outline-none focus:border-gold" placeholder="Escribe tu respuesta aquí..."></textarea>
            <p v-if="replyError" class="text-red-500 text-xs">{{ replyError }}</p>
            <button type="submit" class="bg-ink text-paper px-4 py-2 rounded hover:opacity-90" :disabled="busy">Enviar respuesta</button>
          </form>
          <!-- Respuestas -->
          <div v-if="comment.replies && comment.replies.length > 0" class="ml-8 mt-4 space-y-4 border-l-4 border-ink pl-4">
            <div v-for="reply in comment.replies" :key="reply.id">
              <CommentBody
                :comment="reply"
                :is-own="isOwn(reply)"
                :editing="editingId === reply.id"
                :busy="busy"
                v-model:edit-text="editText"
                @edit="startEdit(reply)"
                @cancel="editingId = null"
                @save="saveEdit(reply)"
                @delete="removeComment(reply)"
              />
            </div>
          </div>
        </div>
      </div>
      <p v-else class="text-center text-gray-600 mb-8">No hay comentarios todavía.</p>

      <div v-if="isLoggedIn" class="mt-8">
        <h3 class="text-xl font-bold mb-4">Añadir comentario</h3>
        <form @submit.prevent="addComment(null)" class="space-y-4">
          <textarea v-model="newComment" rows="4" maxlength="1000" class="w-full px-4 py-2 border-2 border-ink rounded focus:outline-none focus:border-gold" placeholder="Escribe tu comentario aquí..."></textarea>
          <p v-if="commentError" class="text-red-500 text-xs">{{ commentError }}</p>
          <button type="submit" class="bg-ink text-paper px-6 py-2 rounded hover:opacity-90" :disabled="busy">Enviar comentario</button>
        </form>
      </div>
      <p v-else class="text-center text-gray-600">
        <RouterLink :to="{ name: 'IniciarSesion', query: { redirect: route.fullPath } }" class="underline hover:text-gold">Inicia sesión</RouterLink>
        para añadir comentarios.
      </p>
    </article>
  </div>
</template>

<script setup>
import { ref, watch, computed, nextTick } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import api, { apiErrorMessage } from '@/services/api.js'
import CommentBody from '@/components/CommentBody.vue'
import { authorName, formatDate } from '@/utils/format.js'
import { renderEmbeds } from '@/utils/embeds.js'

const authStore = useAuthStore()
const isLoggedIn = computed(() => authStore.isLoggedIn)

const route = useRoute()
const noticia = ref(null)
const loading = ref(true)
const error = ref(null)
const notFound = ref(false)

const newComment = ref('')
const replyComment = ref('')
const replyingTo = ref(null)
const commentError = ref(null)
const replyError = ref(null)
const actionError = ref(null)
const busy = ref(false)

const editingId = ref(null)
const editText = ref('')

function isOwn(comment) {
  return isLoggedIn.value && comment.author?.id === authStore.userId
}

async function fetchNoticia({ quiet = false } = {}) {
  if (!quiet) loading.value = true
  error.value = null
  notFound.value = false
  try {
    const response = await api.get(`/articles/${route.params.id}`)
    noticia.value = response.data.article
    document.title = `${noticia.value.title} · Ágora Noticias`
  } catch (err) {
    if (err.response?.status === 404) {
      notFound.value = true
    } else {
      error.value = 'No se ha podido cargar la noticia. Inténtalo más tarde.'
    }
  } finally {
    loading.value = false
  }
}

function toggleReply(commentId) {
  replyingTo.value = replyingTo.value === commentId ? null : commentId
  replyComment.value = ''
  replyError.value = null
}

async function addComment(parentId) {
  const content = parentId ? replyComment.value : newComment.value
  const setError = (msg) => { if (parentId) replyError.value = msg; else commentError.value = msg }

  if (!content.trim()) {
    setError('El comentario no puede estar vacío')
    return
  }

  busy.value = true
  setError(null)

  try {
    await api.post('/comments', {
      content,
      article_id: Number(route.params.id),
      parent_id: parentId
    })
    await fetchNoticia({ quiet: true })
    newComment.value = ''
    replyComment.value = ''
    replyingTo.value = null
  } catch (err) {
    setError(apiErrorMessage(err, 'No se ha podido publicar el comentario'))
  } finally {
    busy.value = false
  }
}

function startEdit(comment) {
  editingId.value = comment.id
  editText.value = comment.content
  actionError.value = null
}

async function saveEdit(comment) {
  if (!editText.value.trim()) {
    actionError.value = 'El comentario no puede estar vacío'
    return
  }
  busy.value = true
  actionError.value = null
  try {
    await api.patch(`/comments/${comment.id}`, { content: editText.value })
    editingId.value = null
    await fetchNoticia({ quiet: true })
  } catch (err) {
    actionError.value = apiErrorMessage(err, 'No se ha podido editar el comentario')
  } finally {
    busy.value = false
  }
}

async function removeComment(comment) {
  const hasReplies = comment.replies && comment.replies.length > 0
  const question = hasReplies
    ? '¿Eliminar este comentario? También se eliminarán sus respuestas.'
    : '¿Eliminar este comentario?'
  if (!window.confirm(question)) return

  busy.value = true
  actionError.value = null
  try {
    await api.delete(`/comments/${comment.id}`)
    await fetchNoticia({ quiet: true })
  } catch (err) {
    actionError.value = apiErrorMessage(err, 'No se ha podido eliminar el comentario')
  } finally {
    busy.value = false
  }
}

// Turn editor videos (<oembed>) into players once the article text is in the page.
const contentEl = ref(null)
watch(() => noticia.value?.content, () => nextTick(() => renderEmbeds(contentEl.value)), { flush: 'post' })

// Runs once on load and again when navigating between articles.
watch(() => route.params.id, (id) => {
  if (id) fetchNoticia()
}, { immediate: true })
</script>

<template>
  <div>
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold uppercase text-center mb-8">{{ title }}</h1>
      <div v-if="loading" class="text-center py-8">Cargando noticias...</div>
      <div v-else-if="error" class="text-center py-8 text-red-600">{{ error }}</div>
      <div v-else-if="noticias.length === 0" class="text-center py-8 text-gray-600">
        No hay artículos todavía para esta categoría.
      </div>
      <div v-else class="news-grid">
        <NewsCard
          v-for="noticia in noticias"
          :key="noticia.id"
          :title="noticia.title"
          :author="`por ${authorName(noticia)}`"
          :content="noticia.description"
          :image-src="noticia.descriptionImage || ''"
          :image-alt="`Imagen de ${noticia.title}`"
          :link="`/noticia-detalle/${noticia.id}`"
          :tags="noticia.tags"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import api from '@/services/api.js'
import NewsCard from '@/components/NewsCard.vue'
import { authorName } from '@/utils/format.js'

const route = useRoute()
const noticias = ref([])
const loading = ref(true)
const error = ref(null)

const slug = computed(() => String(route.params.slug || ''))
const title = computed(() => slug.value.charAt(0).toUpperCase() + slug.value.slice(1))

async function fetchNoticias() {
  loading.value = true
  error.value = null
  try {
    const response = await api.get(`/articles/category/${encodeURIComponent(slug.value)}`)
    noticias.value = response.data.articles || []
    document.title = `${title.value} · Ágora Noticias`
  } catch {
    error.value = 'No se han podido cargar las noticias. Inténtalo más tarde.'
  } finally {
    loading.value = false
  }
}

watch(slug, fetchNoticias, { immediate: true })
</script>

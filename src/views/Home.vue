<template>
  <div>
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold uppercase text-center mb-8">Últimas noticias</h1>
      <div v-if="!loading && !error && noticias.length === 0" class="text-center py-8 text-gray-600">
        No hay artículos todavía.
      </div>
      <div v-else class="news-grid">
        <NewsCard
          v-for="noticia in noticias"
          :key="noticia.id"
          :title="noticia.title"
          :author="`por ${noticia.user.name}`"
          :content="noticia.description"
          :image-src="noticia.descriptionImage"
          :image-alt="`Imagen de ${noticia.title}`"
          :link="`/noticia-detalle/${noticia.id}`"
          :headline-class="headlineClass"
          :tags="noticia.tags"
        />
      </div>
      <div v-if="loading" class="text-center py-8">Cargando noticias...</div>
      <div v-if="error" class="text-center py-8 text-red-600">{{ error }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '@/services/api.js'
import NewsCard from '@/components/NewsCard.vue'

const noticias = ref([])
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    const response = await api.get('/articles/main')
    noticias.value = response.data.main_articles
  } catch (err) {
    error.value = err.message || 'Error al cargar noticias'
  } finally {
    loading.value = false
  }
})
</script>
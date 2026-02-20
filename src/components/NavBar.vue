<template>
  <nav class="sticky top-0 z-20 py-4 border-b-2 border-paper bg-ink">
    <div class="container mx-auto flex items-center justify-center px-4">
      <ul class="flex space-x-6">
        <li>
            <RouterLink to="/" class="nav-link text-paper hover:text-gold" active-class="border-b-2 border-paper pb-1">Inicio</RouterLink>
        </li>
        <li v-for="tag in tags" :key="tag.name">
          <RouterLink :to="`/${tag.name}`" class="nav-link text-paper hover:text-gold" active-class="border-b-2 border-paper pb-1">{{ tag.name }}</RouterLink>
        </li>
      </ul>
      <div v-if="loading" class="text-paper">Cargando tags...</div>
      <div v-if="error" class="text-red-400">{{ error }}</div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import api from '@/services/api.js'

const tags = ref([])
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    const response = await api.get('/tags')
    tags.value = response.data.tags
  } catch (err) {
    error.value = err.message || 'Error al cargar tags'
  } finally {
    loading.value = false
  }
})
</script>
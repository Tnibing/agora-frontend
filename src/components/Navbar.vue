<template>
  <nav class="sticky top-0 z-20 bg-ink border-b-2 border-paper">
    <div class="container mx-auto flex items-center justify-between px-4 py-4">
      <RouterLink to="/" class="text-paper font-bold text-xl">Ágora Noticias</RouterLink>

      <button
        @click="isOpen = !isOpen"
        class="md:hidden text-paper focus:outline-none"
        :aria-expanded="isOpen"
        aria-label="Abrir menú de categorías"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none"
             viewBox="0 0 24 24" stroke="currentColor">
          <path v-if="!isOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"/>
          <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>

      <ul class="hidden md:flex space-x-6">
        <li>
          <RouterLink to="/" class="nav-link text-paper hover:text-gold" active-class="border-b-2 border-paper pb-1">Inicio</RouterLink>
        </li>
        <li v-for="tag in tags" :key="tag.name">
          <RouterLink :to="{ name: 'TagView', params: { slug: tag.name } }" class="nav-link text-paper hover:text-gold" active-class="border-b-2 border-paper pb-1">
            {{ tag.name }}
          </RouterLink>
        </li>
      </ul>
    </div>

    <transition name="slide">
      <div v-show="isOpen" class="md:hidden bg-ink border-t border-paper overflow-x-auto">
        <ul class="flex space-x-4 px-4 py-2 whitespace-nowrap">
          <li>
            <RouterLink to="/" class="nav-link text-paper hover:text-gold" @click="isOpen = false">Inicio</RouterLink>
          </li>
          <li v-for="tag in tags" :key="tag.name">
            <RouterLink :to="{ name: 'TagView', params: { slug: tag.name } }" class="nav-link text-paper hover:text-gold" @click="isOpen = false">
              {{ tag.name }}
            </RouterLink>
          </li>
        </ul>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import api from '@/services/api.js'

const tags = ref([])
const isOpen = ref(false)

onMounted(async () => {
  try {
    const response = await api.get('/tags')
    tags.value = response.data.tags
  } catch {
    // Without categories the bar still shows "Inicio".
    tags.value = []
  }
})
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: max-height 0.3s ease-out;
}
.slide-enter-from,
.slide-leave-to {
  max-height: 0;
}
.slide-enter-to,
.slide-leave-from {
  max-height: 200px;
}

.overflow-x-auto {
  -webkit-overflow-scrolling: touch;
}
</style>

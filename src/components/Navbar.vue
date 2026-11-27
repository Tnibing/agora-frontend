<template>
  <nav ref="navEl" class="sticky top-0 z-20 bg-ink border-b-2 border-paper">
    <div class="container mx-auto flex items-center justify-between px-4 py-4">
      <RouterLink to="/" class="text-paper font-bold text-xl">Ágora Noticias</RouterLink>

      <button
        @click="isOpen = !isOpen"
        class="md:hidden text-paper focus:outline-none"
        :aria-expanded="isOpen"
        aria-controls="mobile-menu"
        :aria-label="isOpen ? 'Cerrar menú de categorías' : 'Abrir menú de categorías'"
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
      <div v-show="isOpen" id="mobile-menu" class="mobile-menu md:hidden bg-ink border-t border-paper">
        <ul class="flex flex-col py-2">
          <li>
            <RouterLink to="/" class="mobile-link" exact-active-class="text-gold" @click="isOpen = false">Inicio</RouterLink>
          </li>
          <li v-for="tag in tags" :key="tag.name">
            <RouterLink :to="{ name: 'TagView', params: { slug: tag.name } }" class="mobile-link" active-class="text-gold" @click="isOpen = false">
              {{ tag.name }}
            </RouterLink>
          </li>
        </ul>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import api from '@/services/api.js'

const tags = ref([])
const isOpen = ref(false)
const navEl = ref(null)
const route = useRoute()

// Close the mobile menu whenever the page changes (back button included).
watch(() => route.fullPath, () => {
  isOpen.value = false
})

// ...when tapping or clicking anywhere outside the bar...
function onPointerDown(event) {
  if (isOpen.value && navEl.value && !navEl.value.contains(event.target)) {
    isOpen.value = false
  }
}

// ...and with the Escape key.
function onKeyDown(event) {
  if (event.key === 'Escape') isOpen.value = false
}

onMounted(() => {
  document.addEventListener('pointerdown', onPointerDown)
  document.addEventListener('keydown', onKeyDown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('keydown', onKeyDown)
})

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
@reference "../assets/styles/main.css";

/* Vertical list on mobile; scrolls if there are many categories. */
.mobile-menu {
  max-height: 70vh;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.mobile-link {
  @apply block px-4 py-3 uppercase tracking-wide text-paper border-b border-paper/20 transition-colors;
}

.mobile-link:hover,
.mobile-link:focus-visible {
  @apply text-gold bg-white/5;
}

li:last-child > .mobile-link {
  @apply border-b-0;
}

.slide-enter-active,
.slide-leave-active {
  transition: max-height 0.3s ease-out;
  overflow: hidden;
}
.slide-enter-from,
.slide-leave-to {
  max-height: 0;
}
.slide-enter-to,
.slide-leave-from {
  max-height: 70vh;
}
</style>

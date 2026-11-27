<template>
  <div class="text-center py-8 border-b-4 border-ink">
    <div class="mb-3">
      <header class="newspaper-title">Ágora Noticias</header>
    </div>
    <div class="newspaper-subhead flex flex-col sm:flex-row items-center justify-between gap-2 px-4">
      <span>Valencia, {{ today }}</span>
      <template v-if="isLoggedIn">
        <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <RouterLink to="/perfil" class="nav-link hover:text-gold">Bienvenido, {{ userName }}</RouterLink>
          <button @click="logout" class="nav-link hover:text-gold">Cerrar sesión</button>
        </div>
      </template>
      <template v-else>
        <div class="flex flex-wrap justify-center gap-x-4 gap-y-1">
          <RouterLink to="/iniciar-sesion" class="nav-link hover:text-gold">Iniciar sesión</RouterLink>
          <RouterLink to="/crear-cuenta" class="nav-link hover:text-gold">Crear cuenta</RouterLink>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()
const isLoggedIn = computed(() => authStore.isLoggedIn)
const userName = computed(() => authStore.userName)

const today = ref(new Date().toLocaleDateString('es-ES', {
  day: 'numeric',
  month: 'long',
  year: 'numeric'
}))

async function logout() {
  await authStore.logout()
  router.push('/')
}
</script>
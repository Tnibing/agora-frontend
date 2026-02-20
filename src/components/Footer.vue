<template>
  <footer class="py-6 border-t-2 border-ink bg-paper mt-8">
    <div class="container mx-auto flex flex-col md:flex-row items-center justify-between px-4 space-y-4 md:space-y-0">
      <div class="newspaper-title text-2xl">Ágora Noticias</div>
      <div class="flex items-center space-x-4 text-sm">
        <RouterLink to="/politica-de-cookies" class="nav-link">Política de cookies</RouterLink>
        <span class="text-ink">|</span>
        <RouterLink to="/politica-de-privacidad" class="nav-link">Política de privacidad</RouterLink>
        <span class="text-ink">|</span>
        <RouterLink to="/terminos-de-uso" class="nav-link">Términos de uso</RouterLink>
      </div>
      <div class="text-center md:text-right space-y-2">
        <p class="text-sm">© {{ currentYear }} Ágora Noticias. Todos los derechos reservados.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { ref } from 'vue'

const currentYear = ref(new Date().getFullYear())
</script>
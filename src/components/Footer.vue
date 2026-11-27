<template>
  <footer class="py-6 border-t-2 border-ink bg-paper mt-8">
    <div class="container mx-auto flex flex-col xl:flex-row items-center justify-between px-4 space-y-4 xl:space-y-0">
      <div class="newspaper-title text-2xl">Ágora Noticias</div>
      <div class="flex flex-col sm:flex-row items-center justify-center gap-x-4 gap-y-2 text-sm">
        <RouterLink to="/politica-de-cookies" class="nav-link">Política de cookies</RouterLink>
        <span class="hidden sm:inline text-ink" aria-hidden="true">|</span>
        <RouterLink to="/politica-de-privacidad" class="nav-link">Política de privacidad</RouterLink>
        <span class="hidden sm:inline text-ink" aria-hidden="true">|</span>
        <RouterLink to="/terminos-de-uso" class="nav-link">Términos de uso</RouterLink>
      </div>
      <div class="text-center xl:text-right space-y-2">
        <p class="text-sm">© {{ currentYear }} Ágora Noticias. Todos los derechos reservados.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router'
const currentYear = new Date().getFullYear()
</script>
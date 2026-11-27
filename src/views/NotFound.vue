<template>
  <div class="container mx-auto px-4 py-16 text-center">
    <h1 class="text-6xl font-bold mb-4">404</h1>
    <p class="text-xl mb-8">La página que buscas no existe.</p>
    <RouterLink to="/" class="bg-ink text-paper px-6 py-3 rounded hover:opacity-90">Volver a la portada</RouterLink>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

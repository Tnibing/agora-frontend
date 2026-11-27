<template>
  <div class="container mx-auto px-4 py-8 max-w-md">
    <h1 class="text-3xl font-bold uppercase text-center mb-6">Iniciar Sesión</h1>
    <form @submit.prevent="handleLogin" class="space-y-4 flex flex-col items-center">
      <div class="w-full sm:w-64 md:w-100">
        <label for="email" class="block text-sm font-medium text-ink mb-1">Correo electrónico</label>
        <input id="email" v-model="email" type="email" autocomplete="email" class="w-full px-4 py-2 rounded" :class="{ 'border-red-500': errors.email }" />
        <p v-if="errors.email" class="text-red-500 text-xs mt-1">{{ errors.email }}</p>
      </div>
      <div class="w-full sm:w-64 md:w-100">
        <label for="password" class="block text-sm font-medium text-ink mb-1">Contraseña</label>
        <input id="password" v-model="password" type="password" autocomplete="current-password" class="w-full px-4 py-2 rounded" :class="{ 'border-red-500': errors.password }" />
        <p v-if="errors.password" class="text-red-500 text-xs mt-1">{{ errors.password }}</p>
      </div>
      <button type="submit" class="w-48 bg-ink text-paper px-4 py-3 rounded hover:opacity-90" :disabled="loading">Iniciar Sesión</button>
      <p v-if="serverError" class="text-red-500 text-center mt-4">{{ serverError }}</p>
    </form>
    <p class="text-center mt-4 text-sm text-gray-600">¿Has olvidado tu contraseña? Contacta con un administrador para que te asigne una nueva.</p>
    <p class="text-center mt-4 text-sm">¿No tienes cuenta? <RouterLink to="/crear-cuenta" class="hover:text-gold">Crea una</RouterLink></p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { apiErrorMessage } from '@/services/api.js'

const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()

// Only internal paths, so a crafted link cannot send users to another site.
function safeRedirect(target) {
  return typeof target === 'string' && target.startsWith('/') && !target.startsWith('//') ? target : '/'
}

const email = ref('')
const password = ref('')
const errors = ref({})
const loading = ref(false)
const serverError = ref('')

function validateForm() {
  errors.value = {}
  let isValid = true

  if (!email.value) {
    errors.value.email = 'El correo electrónico es requerido'
    isValid = false
  } else if (!/\S+@\S+\.\S+/.test(email.value)) {
    errors.value.email = 'El correo electrónico no es válido'
    isValid = false
  }

  if (!password.value) {
    errors.value.password = 'La contraseña es requerida'
    isValid = false
  }

  return isValid
}

async function handleLogin() {
  if (!validateForm()) return

  loading.value = true
  serverError.value = ''

  try {
    await authStore.login({ email: email.value, password: password.value })
    router.push(safeRedirect(route.query.redirect))
  } catch (err) {
    serverError.value = apiErrorMessage(err, 'No se ha podido iniciar sesión')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
@reference "../assets/styles/main.css";

input {
  @apply border-2 border-ink;
}

input:focus {
  @apply border-gold;
}

input.border-red-500 {
  @apply border-red-500;
}
</style>
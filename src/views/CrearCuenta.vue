<template>
  <div class="container mx-auto px-4 py-8 max-w-md">
    <h1 class="text-3xl font-bold uppercase text-center mb-6">Crear Cuenta</h1>
    <form @submit.prevent="handleRegistro" class="space-y-4 flex flex-col items-center">
      
      <div class="w-full sm:w-64 md:w-100">
        <label for="name" class="block text-sm font-medium text-ink mb-1">Nombre</label>
        <input id="name" v-model="name" type="text" class="w-full px-4 py-2 rounded" :class="{ 'border-red-500': errors.name }" />
        <p v-if="errors.name" class="text-red-500 text-xs mt-1">{{ errors.name }}</p>
      </div>

      <div class="w-full sm:w-64 md:w-100">
        <label for="email" class="block text-sm font-medium text-ink mb-1">Correo electrónico</label>
        <input id="email" v-model="email" type="email" class="w-full px-4 py-2 rounded" :class="{ 'border-red-500': errors.email }" />
        <p v-if="errors.email" class="text-red-500 text-xs mt-1">{{ errors.email }}</p>
      </div>

      <div class="w-full sm:w-64 md:w-100">
        <label for="password" class="block text-sm font-medium text-ink mb-1">Contraseña</label>
        <input id="password" v-model="password" type="password" class="w-full px-4 py-2 rounded" :class="{ 'border-red-500': errors.password }" />
        <p v-if="errors.password" class="text-red-500 text-xs mt-1">{{ errors.password }}</p>
      </div>

      <div class="w-full sm:w-64 md:w-100">
        <label for="passwordConfirm" class="block text-sm font-medium text-ink mb-1">Confirmar Contraseña</label>
        <input id="passwordConfirm" v-model="passwordConfirm" type="password" class="w-full px-4 py-2 rounded" :class="{ 'border-red-500': errors.passwordConfirm }" />
        <p v-if="errors.passwordConfirm" class="text-red-500 text-xs mt-1">{{ errors.passwordConfirm }}</p>
      </div>

      <button type="submit" class="w-48 bg-ink text-paper px-4 py-3 rounded hover:opacity-90" :disabled="loading">
        Crear Cuenta
      </button>

      <p v-if="serverError" class="text-red-500 text-center mt-4">{{ serverError }}</p>
    </form>

    <p class="text-center mt-4 text-sm">
      ¿Ya tienes cuenta? 
      <RouterLink to="/iniciar-sesion" class="hover:text-gold">Inicia sesión</RouterLink>
    </p>
  </div>
</template>


<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api.js'

const authStore = useAuthStore()
const router = useRouter()

const name = ref('')
const email = ref('')
const password = ref('')
const passwordConfirm = ref('')
const errors = ref({})
const loading = ref(false)
const serverError = ref('')

function validateForm() {
  errors.value = {}
  let isValid = true

  if (!name.value) {
    errors.value.name = 'El nombre es requerido'
    isValid = false
  }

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
  } else if (password.value.length < 6) {
    errors.value.password = 'La contraseña debe tener al menos 6 caracteres'
    isValid = false
  }

  if (!passwordConfirm.value) {
    errors.value.passwordConfirm = 'La confirmación de contraseña es requerida'
    isValid = false
  } else if (passwordConfirm.value !== password.value) {
    errors.value.passwordConfirm = 'Las contraseñas no coinciden'
    isValid = false
  }

  return isValid
}

async function handleRegistro() {
  if (!validateForm()) return

  loading.value = true
  serverError.value = ''

  try {
    const response = await api.post('/user', { 
      name: name.value,
      email: email.value,
      password: password.value,
      password_confirmation: passwordConfirm.value
    })
    authStore.user = response.data.user
    authStore.token = response.data.token
    localStorage.setItem('authToken', authStore.token)
    localStorage.setItem('authUser', JSON.stringify(authStore.user))
    router.push('/')
  } catch (err) {
    serverError.value = err.response?.data?.message || 'Error al crear cuenta'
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
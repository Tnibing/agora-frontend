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
        <input id="email" v-model="email" type="email" autocomplete="email" class="w-full px-4 py-2 rounded" :class="{ 'border-red-500': errors.email }" />
        <p v-if="errors.email" class="text-red-500 text-xs mt-1">{{ errors.email }}</p>
      </div>

      <div class="w-full sm:w-64 md:w-100">
        <label for="password" class="block text-sm font-medium text-ink mb-1">Contraseña</label>
        <input id="password" v-model="password" type="password" autocomplete="new-password" class="w-full px-4 py-2 rounded" :class="{ 'border-red-500': errors.password }" />
        <p v-if="errors.password" class="text-red-500 text-xs mt-1">{{ errors.password }}</p>
      </div>

      <div class="w-full sm:w-64 md:w-100">
        <label for="passwordConfirm" class="block text-sm font-medium text-ink mb-1">Confirmar Contraseña</label>
        <input id="passwordConfirm" v-model="passwordConfirm" type="password" autocomplete="new-password" class="w-full px-4 py-2 rounded" :class="{ 'border-red-500': errors.passwordConfirm }" />
        <p v-if="errors.passwordConfirm" class="text-red-500 text-xs mt-1">{{ errors.passwordConfirm }}</p>
      </div>

      <div class="w-full sm:w-64 md:w-100">
        <label class="flex items-start gap-2 text-sm">
          <input v-model="acceptTerms" type="checkbox" class="mt-1" />
          <span>
            He leído y acepto los
            <RouterLink to="/terminos-de-uso" class="underline hover:text-gold" target="_blank">términos de uso</RouterLink>
            y la
            <RouterLink to="/politica-de-privacidad" class="underline hover:text-gold" target="_blank">política de privacidad</RouterLink>.
          </span>
        </label>
        <p v-if="errors.acceptTerms" class="text-red-500 text-xs mt-1">{{ errors.acceptTerms }}</p>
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
import { apiErrorMessage } from '@/services/api.js'

const authStore = useAuthStore()
const router = useRouter()

const name = ref('')
const email = ref('')
const password = ref('')
const passwordConfirm = ref('')
const acceptTerms = ref(false)
const errors = ref({})
const loading = ref(false)
const serverError = ref('')

function validateForm() {
  errors.value = {}
  let isValid = true

  if (!name.value.trim()) {
    errors.value.name = 'El nombre es requerido'
    isValid = false
  } else if (name.value.trim().length < 3) {
    errors.value.name = 'El nombre debe tener al menos 3 caracteres'
    isValid = false
  }

  if (!acceptTerms.value) {
    errors.value.acceptTerms = 'Debes aceptar los términos de uso y la política de privacidad'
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
  } else if (password.value.length < 8) {
    errors.value.password = 'La contraseña debe tener al menos 8 caracteres'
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
    await authStore.register({
      name: name.value,
      email: email.value,
      password: password.value,
      password_confirmation: passwordConfirm.value
    })
    router.push('/')
  } catch (err) {
    serverError.value = apiErrorMessage(err, 'No se ha podido crear la cuenta')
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
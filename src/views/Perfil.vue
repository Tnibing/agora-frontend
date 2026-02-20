<template>
  <div class="container mx-auto px-4 py-8 max-w-md">
    <h1 class="text-3xl font-bold uppercase text-center mb-6">Perfil de Usuario</h1>
    <div v-if="loading" class="text-center py-8">Cargando perfil...</div>
    <div v-if="error" class="text-center py-8 text-red-600">{{ error }}</div>
    <div v-else class="space-y-6">
      <div class="text-center">
        <img v-if="user.image" :src="user.image" alt="Imagen de perfil" class="w-32 h-32 rounded-full mx-auto mb-4" />
        <h2 class="text-2xl font-bold">{{ user.name }}</h2>
        <p class="text-sm text-gray-600">{{ user.email }}</p>
        <p class="text-sm text-gray-600 capitalize">Rol: {{ user.role || 'Usuario' }}</p>
      </div>

      <div class="mt-6 flex flex-col items-center gap-3">

        <button
          v-if="!hasDeleteRequest"
          @click="requestDeleteAccount"
          :disabled="deleteLoading"
          class="w-64 bg-red-600 text-white px-4 py-3 rounded hover:opacity-90"
        >
          Solicitar eliminación de cuenta
        </button>

        <div v-else class="text-center">
          <p class="text-sm text-gray-600 mb-2">
            Ya has solicitado la eliminación de tu cuenta
          </p>

          <button
            @click="cancelDeleteAccount"
            :disabled="deleteLoading"
            class="w-64 bg-gray-800 text-white px-4 py-3 rounded hover:opacity-90"
          >
            Cancelar solicitud
          </button>
        </div>

      </div>

      <form @submit.prevent="handleUpdate" class="space-y-4 flex flex-col items-center">
        <div class="w-full sm:w-64 md:w-100">
          <label for="name" class="block text-sm font-medium text-ink mb-1">Nombre</label>
          <input id="name" v-model="form.name" type="text" class="w-full px-4 py-2 rounded" :class="{ 'border-red-500': errors.name }" />
          <p v-if="errors.name" class="text-red-500 text-xs mt-1">{{ errors.name }}</p>
        </div>
        <div class="w-full sm:w-64 md:w-100">
          <label for="email" class="block text-sm font-medium text-ink mb-1">Correo electrónico</label>
          <input id="email" v-model="form.email" type="email" class="w-full px-4 py-2 rounded" :class="{ 'border-red-500': errors.email }" />
          <p v-if="errors.email" class="text-red-500 text-xs mt-1">{{ errors.email }}</p>
        </div>
        <div class="w-full sm:w-64 md:w-100">
          <label for="password" class="block text-sm font-medium text-ink mb-1">Nueva Contraseña (opcional)</label>
          <input id="password" v-model="form.password" type="password" class="w-full px-4 py-2 rounded" :class="{ 'border-red-500': errors.password }" />
          <p v-if="errors.password" class="text-red-500 text-xs mt-1">{{ errors.password }}</p>
        </div>
        <div class="w-full sm:w-64 md:w-100">
          <label for="passwordConfirm" class="block text-sm font-medium text-ink mb-1">Confirmar Nueva Contraseña</label>
          <input id="passwordConfirm" v-model="form.passwordConfirm" type="password" class="w-full px-4 py-2 rounded" :class="{ 'border-red-500': errors.passwordConfirm }" />
          <p v-if="errors.passwordConfirm" class="text-red-500 text-xs mt-1">{{ errors.passwordConfirm }}</p>
        </div>
        <div class="w-full sm:w-64 md:w-100">
          <label for="image" class="block text-sm font-medium text-ink mb-1">Imagen de Perfil (opcional)</label>
          <input id="image" type="file" accept="image/*" @change="handleImageUpload" class="w-full px-4 py-2 border-2 border-ink rounded" />
          <p v-if="errors.image" class="text-red-500 text-xs mt-1">{{ errors.image }}</p>
        </div>
        <button type="submit" class="w-48 bg-ink text-paper px-4 py-3 rounded hover:opacity-90" :disabled="updateLoading">Actualizar Perfil</button>
        <p v-if="serverError" class="text-red-500 text-center mt-4">{{ serverError }}</p>
        <p v-if="successMessage" class="text-green-500 text-center mt-4">{{ successMessage }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api.js'

const authStore = useAuthStore()
const loading = ref(true)
const error = ref(null)
const updateLoading = ref(false)
const serverError = ref(null)
const successMessage = ref(null)
const user = ref(authStore.user)
const form = ref({
  name: '',
  email: '',
  password: '',
  passwordConfirm: '',
  image: null
})
const errors = ref({})

const deleteLoading = ref(false)
const deleteError = ref(null)
const deleteSuccess = ref(false)
const hasDeleteRequest = ref(false)

async function requestDeleteAccount() {

  deleteLoading.value = true
  deleteError.value = null
  deleteSuccess.value = false

  try {
    await api.post('/user/delete-request')

    deleteSuccess.value = true
  } catch (err) {
    deleteError.value =
      err.response?.data?.message || 'No se pudo enviar la solicitud'
  } finally {
    deleteLoading.value = false
  }
}

async function checkDeleteRequest() {
  try {
    const response = await api.get('/user/delete-request')
    hasDeleteRequest.value = response.data.hasDeleteRequest
  } catch (e) {
    console.error('Error checking delete request')
  }
}

async function cancelDeleteAccount() {

  deleteLoading.value = true
  try {
    await api.delete('/user/delete-request')
    hasDeleteRequest.value = false
  } catch (e) {
  } finally {
    deleteLoading.value = false
  }
}

async function loadProfile() {
  loading.value = true
  error.value = null
  try {
    const response = await api.get(`/user/${parseInt(authStore.user.id)}`)
    authStore.user = response.data.user
    user.value = authStore.user
    form.value.name = user.value.name
    form.value.email = user.value.email
  } catch (err) {
    error.value = err.response?.data?.message || 'Error al cargar perfil'
  } finally {
    loading.value = false
  }
}

function handleImageUpload(event) {
  form.value.image = event.target.files[0]
  console.log('Archivo seleccionado:', form.value.image)
}

function validateForm() {
  errors.value = {}
  let isValid = true

  if (form.value.name && !form.value.name.trim()) {
    errors.value.name = 'El nombre no puede estar vacío si se proporciona'
    isValid = false
  }

  if (form.value.email && !/\S+@\S+\.\S+/.test(form.value.email)) {
    errors.value.email = 'El correo electrónico no es válido'
    isValid = false
  }

  if (form.value.password) {
    if (form.value.password.length < 6) {
      errors.value.password = 'La contraseña debe tener al menos 6 caracteres'
      isValid = false
    }
    if (!form.value.passwordConfirm) {
      errors.value.passwordConfirm = 'La confirmación de contraseña es requerida'
      isValid = false
    } else if (form.value.password !== form.value.passwordConfirm) {
      errors.value.passwordConfirm = 'Las contraseñas no coinciden'
      isValid = false
    }
  }

  if (form.value.image && !form.value.image.type.startsWith('image/')) {
    errors.value.image = 'El archivo debe ser una imagen válida'
    isValid = false
  }

  return isValid
}

async function handleUpdate() {
  if (!validateForm()) return

  updateLoading.value = true
  serverError.value = null
  successMessage.value = null

  try {
    let response
    if (form.value.image) {
      const formData = new FormData()
      formData.append('name', form.value.name)
      formData.append('email', form.value.email)
      if (form.value.password) {
        formData.append('password', form.value.password)
        formData.append('password_confirmation', form.value.passwordConfirm)
      }
      formData.append('user_image_url', form.value.image)
      formData.append('_method', 'PATCH')

      response = await api.post(`/user`, formData)
      authStore.user = response.data.user
      successMessage.value = 'Perfil actualizado exitosamente'
      await loadProfile()
    } else {
      const jsonData = {}
      if (form.value.name.trim()) jsonData.name = form.value.name
      if (form.value.email.trim()) jsonData.email = form.value.email
      if (form.value.password) {
        jsonData.password = form.value.password
        jsonData.password_confirmation = form.value.passwordConfirm
      }

      response = await api.patch('/user', jsonData, {
        headers: { 'Content-Type': 'application/json' }
      })
    }

    authStore.user = response.data.user
    successMessage.value = 'Perfil actualizado exitosamente'
    loadProfile()
  } catch (err) {
    serverError.value = err.response?.data?.message || 'Error al actualizar perfil'
  } finally {
    updateLoading.value = false
  }
}

onMounted( () => {
  checkDeleteRequest()
  loadProfile()
})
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

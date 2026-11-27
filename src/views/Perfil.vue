<template>
  <div class="container mx-auto px-4 py-8 max-w-md">
    <h1 class="text-3xl font-bold uppercase text-center mb-6">Perfil de Usuario</h1>
    <div v-if="loading" class="text-center py-8">Cargando perfil...</div>
    <div v-else-if="error" class="text-center py-8 text-red-600">{{ error }}</div>
    <div v-else-if="user" class="space-y-6">
      <div class="text-center">
        <img v-if="user.image" :src="user.image" alt="Imagen de perfil" class="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
        <div v-else class="w-32 h-32 rounded-full mx-auto mb-4 bg-ink text-paper flex items-center justify-center text-5xl font-display" aria-hidden="true">
          {{ initial }}
        </div>
        <h2 class="text-2xl font-bold">{{ user.name }}</h2>
        <p class="text-sm text-gray-600">{{ user.email }}</p>
        <p class="text-sm text-gray-600">Rol: {{ roleLabel }}</p>
      </div>

      <form @submit.prevent="handleUpdate" class="space-y-4 flex flex-col items-center">
        <div class="w-full sm:w-64 md:w-100">
          <label for="name" class="block text-sm font-medium text-ink mb-1">Nombre</label>
          <input id="name" v-model="form.name" type="text" autocomplete="name" class="w-full px-4 py-2 rounded" :class="{ 'border-red-500': errors.name }" />
          <p v-if="errors.name" class="text-red-500 text-xs mt-1">{{ errors.name }}</p>
        </div>
        <div class="w-full sm:w-64 md:w-100">
          <label for="email" class="block text-sm font-medium text-ink mb-1">Correo electrónico</label>
          <input id="email" v-model="form.email" type="email" autocomplete="email" class="w-full px-4 py-2 rounded" :class="{ 'border-red-500': errors.email }" />
          <p v-if="errors.email" class="text-red-500 text-xs mt-1">{{ errors.email }}</p>
        </div>
        <div class="w-full sm:w-64 md:w-100">
          <label for="password" class="block text-sm font-medium text-ink mb-1">Nueva contraseña (opcional)</label>
          <input id="password" v-model="form.password" type="password" autocomplete="new-password" class="w-full px-4 py-2 rounded" :class="{ 'border-red-500': errors.password }" />
          <p v-if="errors.password" class="text-red-500 text-xs mt-1">{{ errors.password }}</p>
        </div>
        <div class="w-full sm:w-64 md:w-100">
          <label for="passwordConfirm" class="block text-sm font-medium text-ink mb-1">Confirmar nueva contraseña</label>
          <input id="passwordConfirm" v-model="form.passwordConfirm" type="password" autocomplete="new-password" class="w-full px-4 py-2 rounded" :class="{ 'border-red-500': errors.passwordConfirm }" />
          <p v-if="errors.passwordConfirm" class="text-red-500 text-xs mt-1">{{ errors.passwordConfirm }}</p>
        </div>
        <div class="w-full sm:w-64 md:w-100">
          <label for="image" class="block text-sm font-medium text-ink mb-1">Imagen de perfil (opcional, máx. 2 MB)</label>
          <input id="image" ref="imageInput" type="file" accept="image/*" @change="handleImageUpload" class="w-full px-4 py-2 border-2 border-ink rounded" />
          <p v-if="errors.image" class="text-red-500 text-xs mt-1">{{ errors.image }}</p>
        </div>
        <button type="submit" class="w-48 bg-ink text-paper px-4 py-3 rounded hover:opacity-90" :disabled="updateLoading">Actualizar perfil</button>
        <p v-if="serverError" class="text-red-500 text-center mt-4">{{ serverError }}</p>
        <p v-if="successMessage" class="text-green-700 text-center mt-4">{{ successMessage }}</p>
      </form>

      <div class="mt-10 pt-6 border-t-2 border-ink flex flex-col items-center gap-3">
        <h3 class="text-lg font-bold uppercase">Eliminar cuenta</h3>
        <template v-if="!hasDeleteRequest">
          <p class="text-sm text-gray-600 text-center">
            Un administrador revisará la solicitud y eliminará tu cuenta, tus comentarios y tu imagen de perfil.
          </p>
          <button
            @click="requestDeleteAccount"
            :disabled="deleteLoading"
            class="w-64 bg-red-600 text-white px-4 py-3 rounded hover:opacity-90"
          >
            Solicitar eliminación de cuenta
          </button>
        </template>
        <template v-else>
          <p class="text-sm text-gray-600 text-center">
            Has solicitado la eliminación de tu cuenta. Puedes cancelarla mientras no se haya procesado.
          </p>
          <button
            @click="cancelDeleteAccount"
            :disabled="deleteLoading"
            class="w-64 bg-gray-800 text-white px-4 py-3 rounded hover:opacity-90"
          >
            Cancelar solicitud
          </button>
        </template>
        <p v-if="deleteError" class="text-red-500 text-sm text-center">{{ deleteError }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import api, { apiErrorMessage } from '@/services/api.js'

const ROLE_LABELS = { user: 'Usuario', editor: 'Editor', admin: 'Administrador' }

const authStore = useAuthStore()
const user = computed(() => authStore.user)
const initial = computed(() => (user.value?.name || '?').charAt(0).toUpperCase())
const roleLabel = computed(() => ROLE_LABELS[user.value?.role] || 'Usuario')

const loading = ref(true)
const error = ref(null)
const updateLoading = ref(false)
const serverError = ref(null)
const successMessage = ref(null)
const imageInput = ref(null)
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
const hasDeleteRequest = ref(false)

function fillForm() {
  form.value = {
    name: user.value.name,
    email: user.value.email,
    password: '',
    passwordConfirm: '',
    image: null
  }
  if (imageInput.value) imageInput.value.value = ''
}

async function loadProfile() {
  loading.value = true
  error.value = null
  try {
    const [profile, deleteRequest] = await Promise.all([
      api.get('/user'),
      api.get('/user/delete-request')
    ])
    authStore.setUser(profile.data.user)
    hasDeleteRequest.value = deleteRequest.data.hasDeleteRequest
    fillForm()
  } catch (err) {
    // A 401 is handled globally (redirect to login).
    if (err.response?.status !== 401) {
      error.value = 'No se ha podido cargar el perfil. Inténtalo más tarde.'
    }
  } finally {
    loading.value = false
  }
}

async function requestDeleteAccount() {
  if (!window.confirm('¿Seguro que quieres solicitar la eliminación de tu cuenta?')) return

  deleteLoading.value = true
  deleteError.value = null
  try {
    await api.post('/user/delete-request')
    hasDeleteRequest.value = true
  } catch (err) {
    deleteError.value = apiErrorMessage(err, 'No se ha podido enviar la solicitud')
  } finally {
    deleteLoading.value = false
  }
}

async function cancelDeleteAccount() {
  deleteLoading.value = true
  deleteError.value = null
  try {
    await api.delete('/user/delete-request')
    hasDeleteRequest.value = false
  } catch (err) {
    deleteError.value = apiErrorMessage(err, 'No se ha podido cancelar la solicitud')
  } finally {
    deleteLoading.value = false
  }
}

function handleImageUpload(event) {
  form.value.image = event.target.files[0] || null
}

function validateForm() {
  errors.value = {}
  let isValid = true

  if (!form.value.name.trim()) {
    errors.value.name = 'El nombre no puede estar vacío'
    isValid = false
  } else if (form.value.name.trim().length < 3) {
    errors.value.name = 'El nombre debe tener al menos 3 caracteres'
    isValid = false
  }

  if (!/\S+@\S+\.\S+/.test(form.value.email)) {
    errors.value.email = 'El correo electrónico no es válido'
    isValid = false
  }

  if (form.value.password) {
    if (form.value.password.length < 8) {
      errors.value.password = 'La contraseña debe tener al menos 8 caracteres'
      isValid = false
    }
    if (form.value.password !== form.value.passwordConfirm) {
      errors.value.passwordConfirm = 'Las contraseñas no coinciden'
      isValid = false
    }
  }

  if (form.value.image) {
    if (!form.value.image.type.startsWith('image/')) {
      errors.value.image = 'El archivo debe ser una imagen válida'
      isValid = false
    } else if (form.value.image.size > 2 * 1024 * 1024) {
      errors.value.image = 'La imagen no puede superar los 2 MB'
      isValid = false
    }
  }

  return isValid
}

async function handleUpdate() {
  if (!validateForm()) return

  updateLoading.value = true
  serverError.value = null
  successMessage.value = null

  // Multipart is only needed for the image; PHP does not read files on a real
  // PATCH, so it goes as POST with _method=PATCH.
  const data = new FormData()
  data.append('_method', 'PATCH')
  data.append('name', form.value.name.trim())
  data.append('email', form.value.email.trim())
  if (form.value.password) {
    data.append('password', form.value.password)
    data.append('password_confirmation', form.value.passwordConfirm)
  }
  if (form.value.image) {
    data.append('user_image_url', form.value.image)
  }

  try {
    const response = await api.post('/user', data)
    authStore.setUser(response.data.user)
    fillForm()
    successMessage.value = 'Perfil actualizado correctamente'
  } catch (err) {
    serverError.value = apiErrorMessage(err, 'No se ha podido actualizar el perfil')
  } finally {
    updateLoading.value = false
  }
}

onMounted(loadProfile)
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

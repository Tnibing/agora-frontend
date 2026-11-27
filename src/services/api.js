import axios from 'axios'
import { useAuthStore } from '@/stores/auth'
import router from '@/router'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { Accept: 'application/json' }
})

api.interceptors.request.use((config) => {
  const authStore = useAuthStore()
  if (authStore.token) {
    config.headers.Authorization = `Bearer ${authStore.token}`
  }
  return config
})

// Expired or revoked token: forget the session and ask the user to log in again.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const authStore = useAuthStore()
    const isLogoutCall = error.config?.url === '/logout'
    if (error.response?.status === 401 && authStore.isLoggedIn && !isLogoutCall) {
      authStore.clearSession()
      router.push({ name: 'IniciarSesion', query: { redirect: router.currentRoute.value.fullPath } })
    }
    return Promise.reject(error)
  }
)

/**
 * Human-readable message from an API error: the first validation error,
 * the server message, or a fallback.
 */
export function apiErrorMessage(error, fallback = 'Ha ocurrido un error. Inténtalo de nuevo.') {
  const data = error?.response?.data
  if (error?.response?.status === 429) return 'Demasiados intentos. Espera un minuto e inténtalo de nuevo.'
  if (data?.errors) {
    const first = Object.values(data.errors)[0]
    if (Array.isArray(first) && first.length) return first[0]
  }
  return data?.message || fallback
}

export default api

// src/stores/auth.js
import { defineStore } from 'pinia'
import api from '@/services/api.js'

const TOKEN_KEY = 'authToken'
const USER_KEY = 'authUser'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: null
  }),
  getters: {
    isLoggedIn: (state) => !!state.token,
    userName: (state) => (state.user ? state.user.name : ''),
    userId: (state) => (state.user ? state.user.id : null)
  },
  actions: {
    setSession(user, token) {
      this.user = user
      this.token = token
      localStorage.setItem(TOKEN_KEY, token)
      localStorage.setItem(USER_KEY, JSON.stringify(user))
    },
    setUser(user) {
      this.user = user
      localStorage.setItem(USER_KEY, JSON.stringify(user))
    },
    async login(credentials) {
      const response = await api.post('/login', credentials)
      this.setSession(response.data.user, response.data.token)
    },
    async register(data) {
      const response = await api.post('/user', data)
      this.setSession(response.data.user, response.data.token)
    },
    async logout() {
      // Revoke the token on the server too; forget it locally even if that fails.
      if (this.token) {
        try {
          await api.post('/logout')
        } catch {
          // token already expired or server unreachable: nothing else to do
        }
      }
      this.clearSession()
    },
    clearSession() {
      this.user = null
      this.token = null
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
    },
    loadFromStorage() {
      const token = localStorage.getItem(TOKEN_KEY)
      const user = localStorage.getItem(USER_KEY)
      if (!token || !user) return
      try {
        this.token = token
        this.user = JSON.parse(user)
      } catch {
        this.clearSession()
      }
    }
  }
})

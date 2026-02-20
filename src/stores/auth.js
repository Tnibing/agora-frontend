// src/stores/auth.js (actualizado con import de api)
import { defineStore } from 'pinia'
import api from '@/services/api.js'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: null
  }),
  getters: {
    isLoggedIn: (state) => !!state.token,
    userName: (state) => state.user ? state.user.name : ''
  },
  actions: {
    async login(credentials) {
      const response = await api.post('/login', credentials)
      this.user = response.data.user
      this.token = response.data.token
      localStorage.setItem('authToken', this.token)
      localStorage.setItem('authUser', JSON.stringify(this.user))
    },
    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('authToken')
      localStorage.removeItem('authUser')
    },
    loadFromStorage() {
      const token = localStorage.getItem('authToken')
      const user = localStorage.getItem('authUser')
      if (token && user) {
        this.token = token
        this.user = JSON.parse(user)
      }
    }
  }
})
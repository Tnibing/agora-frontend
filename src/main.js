import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useAuthStore } from '@/stores/auth'
import './assets/styles/main.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)

// Restore the session before the router runs its guards (e.g. /perfil).
useAuthStore(pinia).loadFromStorage()

app.use(router)
app.mount('#app')

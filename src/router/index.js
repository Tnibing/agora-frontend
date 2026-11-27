// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import Home from '@/views/Home.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    // Under /categoria/ so a category can never clash with another page (e.g. "perfil").
    path: '/categoria/:slug',
    name: 'TagView',
    component: () => import('@/views/TagView.vue')
  },
  {
    path: '/politica-de-cookies',
    name: 'PoliticaCookies',
    component: () => import('@/views/PoliticaCookies.vue'),
    meta: { title: 'Política de cookies' }
  },
  {
    path: '/politica-de-privacidad',
    name: 'PoliticaPrivacidad',
    component: () => import('@/views/PoliticaPrivacidad.vue'),
    meta: { title: 'Política de privacidad' }
  },
  {
    path: '/terminos-de-uso',
    name: 'TerminosDeUso',
    component: () => import('@/views/TerminosDeUso.vue'),
    meta: { title: 'Términos de uso' }
  },
  {
    path: '/iniciar-sesion',
    name: 'IniciarSesion',
    component: () => import('@/views/IniciarSesion.vue'),
    meta: { guestOnly: true, title: 'Iniciar sesión' }
  },
  {
    path: '/crear-cuenta',
    name: 'CrearCuenta',
    component: () => import('@/views/CrearCuenta.vue'),
    meta: { guestOnly: true, title: 'Crear cuenta' }
  },
  {
    path: '/noticia-detalle/:id(\\d+)',
    name: 'NoticiaDetalle',
    component: () => import('@/views/NoticiaDetalle.vue')
  },
  {
    path: '/perfil',
    name: 'Perfil',
    component: () => import('@/views/Perfil.vue'),
    meta: { requiresAuth: true, title: 'Mi perfil' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound.vue'),
    meta: { title: 'Página no encontrada' }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 }
  }
})

router.beforeEach((to) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    return { name: 'IniciarSesion', query: { redirect: to.fullPath } }
  }
  if (to.meta.guestOnly && authStore.isLoggedIn) {
    return { name: 'Home' }
  }
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · Ágora Noticias` : 'Ágora Noticias'
})

export default router

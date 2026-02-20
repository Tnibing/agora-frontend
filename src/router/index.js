// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import TagView from '@/views/TagView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/:slug',
    name: 'TagView',
    component: TagView
  },
  {
    path: '/politica-de-cookies',
    name: 'PoliticaCookies',
    component: () => import('@/views/PoliticaCookies.vue')
  },
  {
    path: '/politica-de-privacidad',
    name: 'PoliticaPrivacidad',
    component: () => import('@/views/PoliticaPrivacidad.vue')
  },
  {
    path: '/terminos-de-uso',
    name: 'TerminosDeUso',
    component: () => import('@/views/TerminosDeUso.vue')
  },
  {
    path: '/iniciar-sesion',
    name: 'IniciarSesion',
    component: () => import('@/views/IniciarSesion.vue')
  },
  {
    path: '/crear-cuenta',
    name: 'CrearCuenta',
    component: () => import('@/views/CrearCuenta.vue')
  },
  {
    path: '/noticia-detalle/:id',
    name: 'NoticiaDetalle',
    component: () => import('@/views/NoticiaDetalle.vue')
  },
  {
    path: '/perfil',
    name: 'Perfil',
    component: () => import('@/views/Perfil.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router

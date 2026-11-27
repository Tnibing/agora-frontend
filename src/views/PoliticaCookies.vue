<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-4xl font-bold uppercase text-center mb-8">Política de Cookies</h1>
    <div class="prose max-w-none text-left md:text-justify space-y-4">
      <p>La web pública de Ágora Noticias <strong>no utiliza cookies</strong>, ni propias ni de terceros, con fines publicitarios, analíticos o de seguimiento.</p>
      <p>Para mantener tu sesión iniciada, el navegador guarda en su almacenamiento local (<em>localStorage</em>) un identificador de sesión y tus datos básicos de perfil. Es un almacenamiento técnico, estrictamente necesario para el servicio que solicitas al iniciar sesión, por lo que no requiere consentimiento (art. 22.2 LSSI-CE). Se borra al cerrar sesión y deja de ser válido a los 7 días.</p>
      <p>El panel de administración, usado solo por el equipo editorial, utiliza cookies técnicas de sesión y de seguridad (protección CSRF) que también son estrictamente necesarias.</p>
      <p>Si una noticia incluye un vídeo de YouTube o Vimeo, el reproductor se carga desde esos servicios en su modo de privacidad mejorada; al reproducirlo pueden instalar sus propias cookies, que se rigen por sus políticas.</p>
      <p>Las tipografías se cargan desde Google Fonts; Google no instala cookies por ello, pero recibe tu dirección IP (ver la <RouterLink to="/politica-de-privacidad" class="underline">política de privacidad</RouterLink>).</p>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

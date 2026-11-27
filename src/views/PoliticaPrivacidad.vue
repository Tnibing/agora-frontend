<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-4xl font-bold uppercase text-center mb-8">Política de Privacidad</h1>
    <div class="prose max-w-none text-left md:text-justify space-y-4">
      <p>Ágora Noticias es un sitio sin ánimo de lucro: no tiene publicidad ni actividad económica. Esta política explica qué datos personales trata, para qué y cuáles son tus derechos, conforme al Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).</p>

      <h2 class="text-2xl font-bold">Responsable del tratamiento</h2>
      <p>Los administradores de Ágora Noticias.</p>

      <h2 class="text-2xl font-bold">Qué datos tratamos</h2>
      <ul class="list-disc pl-6 space-y-2">
        <li><strong>Datos de la cuenta:</strong> nombre, correo electrónico, contraseña (guardada cifrada, nunca en claro) e imagen de perfil si la subes.</li>
        <li><strong>Comentarios</strong> que publicas en las noticias, junto con tu nombre visible y tu imagen de perfil.</li>
        <li><strong>Datos técnicos:</strong> dirección IP y datos de conexión que el servidor registra por seguridad (por ejemplo, para limitar intentos de inicio de sesión).</li>
      </ul>
      <p>Tu correo electrónico se usa <strong>solo para iniciar sesión</strong>: no te enviaremos correos y no se muestra públicamente; solo lo ven tú y los administradores del sitio.</p>

      <h2 class="text-2xl font-bold">Para qué y con qué base legal</h2>
      <ul class="list-disc pl-6 space-y-2">
        <li>Gestionar tu cuenta y permitirte comentar: ejecución de las condiciones de uso que aceptas al registrarte (art. 6.1.b RGPD).</li>
        <li>Moderar los contenidos y proteger el sitio frente a abusos: interés legítimo (art. 6.1.f RGPD).</li>
      </ul>
      <p>No vendemos ni cedemos tus datos a terceros con fines comerciales ni publicitarios, y no tomamos decisiones automatizadas sobre ti.</p>

      <h2 class="text-2xl font-bold">Proveedores</h2>
      <p>Los datos se almacenan en el servidor donde está alojado el sitio. Las tipografías de la web se cargan desde Google Fonts, por lo que tu navegador envía tu dirección IP a Google al visitar el sitio. Los vídeos incrustados en algunas noticias se cargan desde YouTube o Vimeo, que reciben igualmente tu dirección IP.</p>

      <h2 class="text-2xl font-bold">Cuánto tiempo los conservamos</h2>
      <p>Mientras tengas la cuenta. Puedes solicitar su eliminación desde tu <RouterLink to="/perfil" class="underline">perfil</RouterLink>: al procesarla se borran tu cuenta, tus comentarios y tu imagen de perfil. Si eras autor de noticias, estas se conservan y aparecen como autor «Borrado».</p>

      <h2 class="text-2xl font-bold">Tus derechos</h2>
      <p>Tienes derecho de acceso, rectificación, supresión, oposición, limitación y portabilidad. Puedes consultar y modificar tus datos en cualquier momento desde tu <RouterLink to="/perfil" class="underline">perfil</RouterLink>, solicitar allí la eliminación de tu cuenta, o dirigirte a los administradores del sitio para cualquier otra petición. Si consideras que no hemos atendido correctamente tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" class="underline" target="_blank" rel="noopener noreferrer">www.aepd.es</a>).</p>

      <h2 class="text-2xl font-bold">Moderación</h2>
      <p>Los administradores pueden eliminar comentarios o cuentas que incumplan los <RouterLink to="/terminos-de-uso" class="underline">términos de uso</RouterLink> (spam, lenguaje ofensivo, acoso o contenido ilegal).</p>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

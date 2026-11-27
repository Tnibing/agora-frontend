# Ágora Noticias — Frontend

Web pública de Ágora Noticias: Vue 3 + Vue Router + Pinia + Tailwind CSS 4, servida con Vite.
Consume la API del repositorio `agora-backend`.

## Desarrollo

```bash
cp .env.example .env   # VITE_API_URL
npm install
npm run dev
```

## Producción (Hostinger)

Hostinger no necesita Node: compila en tu ordenador y sube el resultado.

1. En `.env` pon `VITE_API_URL=https://api.tu-dominio.es/api`.
2. ```bash
   npm ci
   npm run build          # genera dist/
   ```
3. **hPanel → Administrador de archivos:** sube el *contenido* de `dist/` (incluido el archivo
   oculto `.htaccess`) a `public_html/` del dominio principal.
4. Activa el **SSL** del dominio. El `.htaccess` fuerza HTTPS y hace que las rutas de la SPA
   (`/perfil`, `/noticia-detalle/3`...) funcionen al recargar la página.
5. En el backend, `FRONTEND_URL` debe ser `https://tu-dominio.es` (CORS).

Las variables `VITE_*` se incrustan al compilar: si cambian, vuelve a ejecutar `npm run build` y sube `dist/` otra vez.

## Páginas legales

Política de privacidad, de cookies y términos de uso, redactadas para un sitio **sin ánimo de lucro**
(sin publicidad ni actividad económica), que por eso no necesita aviso legal con NIF y domicilio (LSSI-CE).
Si el sitio llegara a tener ingresos (anuncios, patrocinios...), habría que añadirlo.

## Cuentas

- Registro e inicio de sesión con email y contraseña (mínimo 8 caracteres). No se envían correos:
  si alguien olvida la contraseña, un administrador le asigna una nueva desde el panel.
- La sesión dura 7 días; al cerrar sesión el token se revoca también en el servidor.
- Cada usuario puede editar y borrar sus propios comentarios y solicitar la eliminación de su cuenta.
- Las noticias de autores eliminados aparecen como «Borrado».

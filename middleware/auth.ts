/**
 * Route middleware: middleware/auth.ts
 *
 * Aktiveres med definePageMeta({ middleware: 'auth' }).
 * Kører FØR siden renderes.
 *
 * Globale middlewares navngives: middleware/auth.global.ts
 */
export default defineNuxtRouteMiddleware((to, _from) => {
  // Denne demo-middleware logger blot navigationen
  if (import.meta.client) {
    console.log(`[Middleware] auth.ts: navigerer til ${to.path}`)
  }
  // I en rigtig app: tjek session → navigateTo('/login') hvis ikke autentificeret
})

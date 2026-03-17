/**
 * Global route middleware: middleware/logger.global.ts
 *
 * Suffikset '.global.ts' = kører på ALLE sider automatisk.
 * Ingen aktivering med definePageMeta() nødvendig.
 */
export default defineNuxtRouteMiddleware((to, from) => {
  if (import.meta.client && from.path !== to.path) {
    console.log(`[Global Middleware] ${from.path || '(start)'} → ${to.path}`)
  }
})

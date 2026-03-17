/**
 * Server middleware (server/middleware/logger.ts)
 *
 * Kører på ALLE requests – demonstrerer server-side middleware.
 * Navn starter ikke med 'api' så den rammer alle ruter.
 */
export default defineEventHandler((event) => {
  const start = Date.now()
  const url = getRequestURL(event)

  // Hook der kører EFTER response er sendt
  event.node.res.on('finish', () => {
    const ms = Date.now() - start
    const status = event.node.res.statusCode
    console.log(`[Nuxt3Demo] ${event.method} ${url.pathname} → ${status} (${ms}ms)`)
  })
})

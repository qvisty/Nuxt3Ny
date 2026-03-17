/**
 * GET /api/time
 *
 * Simpel server route der viser server-tid.
 * Demonstrerer at server-kode KUN kører på serveren.
 */
export default defineEventHandler((event) => {
  // getHeaders() er en Nitro utility – auto-importeret
  const headers = getHeaders(event)

  return {
    serverTime: new Date().toISOString(),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    userAgent: headers['user-agent'] ?? 'ukendt',
    message: 'Denne respons kommer fra Nitro-serveren 🚀',
  }
})

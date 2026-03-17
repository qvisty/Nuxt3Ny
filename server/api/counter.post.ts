/**
 * POST /api/counter
 *
 * Demonstrerer:
 * - readBody()  – læs request body
 * - createError() – kast HTTP-fejl
 * - HTTP metode-binding via filnavn (.post.ts)
 */
export default defineEventHandler(async (event) => {
  const body = await readBody<{ action: 'increment' | 'decrement' | 'reset'; value?: number }>(event)

  if (!body?.action) {
    throw createError({
      statusCode: 400,
      statusMessage: 'action er påkrævet (increment | decrement | reset)',
    })
  }

  // In-memory counter (genstartes med serveren)
  const store = globalThis.__nuxtDemoCounter ?? 0
  let next = store

  switch (body.action) {
    case 'increment': next = store + (body.value ?? 1); break
    case 'decrement': next = store - (body.value ?? 1); break
    case 'reset':     next = 0; break
    default:
      throw createError({ statusCode: 400, statusMessage: 'Ugyldig action' })
  }

  globalThis.__nuxtDemoCounter = next

  return {
    action: body.action,
    previous: store,
    current: next,
    timestamp: new Date().toISOString(),
  }
})

declare global {
  var __nuxtDemoCounter: number
}

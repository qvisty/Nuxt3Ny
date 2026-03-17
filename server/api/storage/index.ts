/**
 * GET /api/storage
 * Hent alle nøgler + værdier fra Nitro storage.
 *
 * useStorage() er auto-importeret i server-kode.
 * Driver konfigureres i nuxt.config.ts under nitro.storage.
 */
export default defineEventHandler(async () => {
  const storage = useStorage('data')
  const keys    = await storage.getKeys()

  const entries: Record<string, unknown> = {}
  for (const key of keys) {
    entries[key] = await storage.getItem(key)
  }

  return { keys, entries, driver: 'memory', timestamp: new Date().toISOString() }
})

/**
 * GET /api/search?q=...&limit=...&category=...
 *
 * Demonstrerer getQuery() – hent query-parametre fra URL.
 */
const dataset = [
  { id: 1,  title: 'useFetch()',           category: 'composables', desc: 'SSR-kompatibel data fetching' },
  { id: 2,  title: 'useState()',           category: 'composables', desc: 'Delt SSR-sikker state' },
  { id: 3,  title: 'useRoute()',           category: 'composables', desc: 'Aktuel rute-information' },
  { id: 4,  title: 'useRuntimeConfig()',   category: 'composables', desc: 'Konfigurationsværdier' },
  { id: 5,  title: 'defineEventHandler()',category: 'server',       desc: 'Nitro API handler' },
  { id: 6,  title: 'readBody()',           category: 'server',       desc: 'Parse request body' },
  { id: 7,  title: 'getQuery()',           category: 'server',       desc: 'Hent query-parametre' },
  { id: 8,  title: 'createError()',        category: 'server',       desc: 'Kast HTTP-fejl' },
  { id: 9,  title: 'useStorage()',         category: 'server',       desc: 'Nitro key-value storage' },
  { id: 10, title: 'definePageMeta()',     category: 'routing',      desc: 'Side-metadata og middleware' },
  { id: 11, title: 'defineNuxtPlugin()',   category: 'plugins',      desc: 'Registrer Nuxt plugin' },
  { id: 12, title: 'useAppConfig()',       category: 'config',       desc: 'App-konfiguration' },
]

export default defineEventHandler((event) => {
  // getQuery() parser alle URL-query-parametre
  const query = getQuery(event)

  const q        = String(query.q         ?? '').toLowerCase()
  const limit    = Math.min(Number(query.limit ?? 10), 50)
  const category = String(query.category  ?? '')

  let results = dataset

  if (q)        results = results.filter(r => r.title.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q))
  if (category) results = results.filter(r => r.category === category)

  return {
    query:    { q, limit, category },
    results:  results.slice(0, limit),
    total:    results.length,
    source:   'server/api/search.get.ts via getQuery(event)',
  }
})

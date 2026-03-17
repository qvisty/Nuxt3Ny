/**
 * GET /api/features
 *
 * Server route (Nitro) – returnerer liste over Nuxt 3-funktioner.
 * Filnavnet 'features.get.ts' definerer automatisk:
 *   - URL:    /api/features
 *   - Method: GET
 */
export default defineEventHandler(() => {
  return {
    timestamp: new Date().toISOString(),
    source: 'Nitro server-runtime',
    features: [
      {
        category: 'Routing',
        items: ['Filbaseret routing', 'Dynamiske segmenter', 'Catch-all ruter', 'Nested routes', 'Route middleware'],
      },
      {
        category: 'Data Fetching',
        items: ['useFetch()', 'useAsyncData()', '$fetch()', 'Server-side rendering', 'Client-side fetching'],
      },
      {
        category: 'State Management',
        items: ['useState()', 'Pinia integration', 'SSR-sikker state', 'Delt state på tværs af komponenter'],
      },
      {
        category: 'Server (Nitro)',
        items: ['API routes', 'Server middleware', 'Event handlers', 'Server utilities', 'Multi-platform deploy'],
      },
      {
        category: 'Auto-imports',
        items: ['Composables', 'Vue APIs', 'Nuxt helpers', 'Server utilities', 'Custom auto-imports'],
      },
      {
        category: 'SEO & Meta',
        items: ['useHead()', 'useSeoMeta()', 'Head-komponenter', 'OG-tags', 'Kanoniske URLs'],
      },
    ],
  }
})

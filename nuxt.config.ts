// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  // ── Modules ───────────────────────────────────────────────────────────────
  modules: [
    '@pinia/nuxt',    // Pinia state management
    '@vueuse/nuxt',   // VueUse composables (auto-importeret)
    '@nuxt/image',    // Optimerede billeder med <NuxtImg>
  ],

  // ── Runtime configuration ─────────────────────────────────────────────────
  runtimeConfig: {
    apiSecret: 'server-only-secret',
    public: {
      appName: 'Nuxt 3 Demo',
      version: '2.0.0',
    },
  },

  // ── App-wide head + page/layout transitions ───────────────────────────────
  app: {
    head: {
      title: 'Nuxt 3 Demo – Selvdokumenterende demonstration',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'En selvdokumenterende Nuxt 3-applikation der demonstrerer alle kernefunktioner.' },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },

    // Side-transitioner (CSS-klasser: .page-enter-*, .page-leave-*)
    pageTransition: { name: 'page', mode: 'out-in' },

    // Layout-transitioner
    layoutTransition: { name: 'layout', mode: 'out-in' },
  },

  // ── Global CSS ────────────────────────────────────────────────────────────
  css: ['~/assets/css/main.css'],

  // ── Route Rules (hybrid rendering per URL) ────────────────────────────────
  routeRules: {
    // SSG: pre-renderes ved build → statisk HTML
    '/':              { prerender: true },
    // SWR: Stale-While-Revalidate cache (10 sekunder)
    '/api/features':  { swr: 10 },
    // ISR: Incremental Static Regeneration (60s TTL)
    '/posts/**':      { isr: 60 },
    // Redirect
    '/old-demo':      { redirect: '/' },
    // Custom response headers
    '/api/**':        { headers: { 'x-powered-by': 'Nitro' } },
  },

  // ── Nitro (server engine) ─────────────────────────────────────────────────
  nitro: {
    // Nøgle/værdi storage backends
    storage: {
      // 'data' er driver-aliasset – bruges som useStorage('data')
      data: { driver: 'memory' },
    },
  },
})

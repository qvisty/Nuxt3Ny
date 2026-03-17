/**
 * app.config.ts – App-niveau konfiguration
 *
 * Forskellen fra runtimeConfig:
 * ┌────────────────────┬──────────────────────┬─────────────────────┐
 * │                    │ app.config.ts        │ runtimeConfig       │
 * ├────────────────────┼──────────────────────┼─────────────────────┤
 * │ Reaktiv            │ Ja (updateAppConfig) │ Nej                 │
 * │ Hot-reload dev     │ Ja                   │ Nej                 │
 * │ Env-variabler      │ Nej                  │ Ja                  │
 * │ Server-only keys   │ Nej                  │ Ja                  │
 * │ TypeScript         │ Fuld auto-completion │ Manuel typing       │
 * └────────────────────┴──────────────────────┴─────────────────────┘
 */
export default defineAppConfig({
  // UI-tema indstillinger
  ui: {
    primary: '#00dc82',
    accent:  '#38bdf8',
    radius:  '10px',
  },

  // App-metadata
  meta: {
    author:      'Nuxt 3 Demo',
    repository:  'https://github.com/nuxt/nuxt',
    docsUrl:     'https://nuxt.com/docs',
    releaseYear: 2022,
  },

  // Feature flags (kan ændres runtime med updateAppConfig)
  features: {
    darkMode:       true,
    animations:     true,
    devBanner:      true,
    experimentalSSE: true,
  },

  // Navigation-konfiguration
  nav: {
    brand:    'Nuxt 3 Demo',
    maxLinks: 16,
  },
})

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  // Runtime configuration - environment variables
  runtimeConfig: {
    // Private keys (server-side only)
    apiSecret: 'server-only-secret',
    // Public keys (exposed to client)
    public: {
      appName: 'Nuxt 3 Demo',
      version: '1.0.0',
    },
  },

  // App metadata and SEO
  app: {
    head: {
      title: 'Nuxt 3 Demo – Selvdokumenterende demonstration',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'En selvdokumenterende Nuxt 3-applikation der demonstrerer alle kernefunktioner.',
        },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },

  // CSS
  css: ['~/assets/css/main.css'],

  // Modules
  modules: [],

  // Nitro (server engine) configuration
  nitro: {
    // Enable experimental features
  },
})

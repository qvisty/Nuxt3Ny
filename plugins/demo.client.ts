/**
 * Plugin: plugins/demo.client.ts
 *
 * Suffikset '.client.ts' = KUN client-side.
 * '.server.ts' = KUN server-side.
 * Ingen suffiks = begge.
 *
 * defineNuxtPlugin() registrerer plugin'et.
 * provide() gør funktioner globalt tilgængelige via useNuxtApp().$xxx.
 */
export default defineNuxtPlugin(() => {
  console.log('[Plugin] demo.client.ts kører kun i browseren')

  return {
    provide: {
      // Tilgængelig som useNuxtApp().$hello() i alle komponenter
      hello: (name: string) => `Hej ${name} fra Nuxt-plugin! 👋`,

      // Tilgængelig som useNuxtApp().$timestamp()
      timestamp: () => new Date().toLocaleString('da-DK'),
    },
  }
})

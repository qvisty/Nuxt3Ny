# Nuxt 3 Demo – Selvdokumenterende demonstration

En applikation der demonstrerer Nuxt 3's kernefunktioner ved selv at bruge dem.

## Start

```bash
npm install
npm run dev
```

Åbn http://localhost:3000

## Hvad demonstreres

| Side | URL | Feature |
|------|-----|---------|
| Forside | `/` | `useFetch`, `useHead`, `useRuntimeConfig` |
| Routing | `/routing` | File-based routing, `useRoute`, `useRouter`, `NuxtLink` |
| Composables | `/composables` | `useState`, `ref`, `computed`, `watch`, auto-import |
| Data Fetching | `/data-fetching` | `useFetch`, `useAsyncData`, `useLazyFetch`, `$fetch` |
| Server API | `/server-api` | Nitro API routes, `readBody`, `createError`, `getRouterParam` |
| State | `/state` | `useState` vs `ref`, delt state, SSR-hydration |
| Layouts | `/layouts-demo` | `layouts/`, `definePageMeta`, named slots |
| Plugins | `/plugins-demo` | `defineNuxtPlugin`, `provide`, `.client.ts` |
| Posts | `/posts` | Nested routes |
| Post | `/posts/[id]` | Dynamiske ruter |
| Catch-all | `/[...slug]` | Catch-all ruter |

## Projektstruktur

```
├── app.vue                     # Rod med NuxtLayout + NuxtPage
├── nuxt.config.ts              # Konfiguration (runtimeConfig, SEO, CSS)
├── assets/css/main.css         # Global styling
├── components/
│   ├── AppNavBar.vue           # Navigation (NuxtLink, useRoute)
│   ├── FeatureCard.vue         # Genbrugelig kort-komponent
│   └── CodeBlock.vue           # Kodevisning
├── composables/
│   ├── useCounter.ts           # useState eksempel
│   ├── useTheme.ts             # useState med enum
│   └── useFormatDate.ts        # Utility composable
├── layouts/
│   ├── default.vue             # Standard layout
│   └── fullscreen.vue          # Alternativt layout
├── middleware/
│   ├── auth.ts                 # Named route middleware
│   └── logger.global.ts        # Global route middleware
├── pages/
│   ├── index.vue
│   ├── routing.vue
│   ├── composables.vue
│   ├── data-fetching.vue
│   ├── server-api.vue
│   ├── state.vue
│   ├── layouts-demo.vue
│   ├── fullscreen-demo.vue
│   ├── plugins-demo.vue
│   ├── posts/
│   │   ├── index.vue
│   │   └── [id].vue
│   └── [...slug].vue
├── plugins/
│   └── demo.client.ts          # Client-only plugin med provide()
├── server/
│   ├── api/
│   │   ├── features.get.ts
│   │   ├── time.get.ts
│   │   ├── counter.post.ts
│   │   └── posts/
│   │       ├── index.get.ts
│   │       └── [id].get.ts
│   ├── middleware/
│   │   └── logger.ts
│   └── utils/
│       └── formatResponse.ts
└── error.vue                   # Global fejlside
```

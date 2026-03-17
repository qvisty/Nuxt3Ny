<script setup lang="ts">
/**
 * Routing-siden demonstrerer:
 * - definePageMeta() til metadata, middleware, layout
 * - useRoute() til at læse params, query, path
 * - useRouter() til programmatisk navigation
 * - NuxtLink med aktiv-klasse
 */
definePageMeta({
  title: 'Routing',
  // middleware: 'auth',  // ← Sådan aktiverer man named middleware
})

useHead({ title: 'Nuxt 3 Demo – Routing' })

const route  = useRoute()
const router = useRouter()

const routeInfo = computed(() => ({
  path:     route.path,
  name:     String(route.name ?? '–'),
  fullPath: route.fullPath,
  query:    route.query,
  params:   route.params,
}))

const addQuery = () => router.push({ query: { demo: 'routing', t: Date.now() } })
const clearQuery = () => router.push({ query: {} })

const demoRoutes = [
  { path: '/',              label: 'index.vue',            desc: 'Forside – rod-rute' },
  { path: '/routing',       label: 'routing.vue',          desc: 'Denne side' },
  { path: '/composables',   label: 'composables.vue',      desc: 'Composables-demo' },
  { path: '/data-fetching', label: 'data-fetching.vue',    desc: 'useFetch / useAsyncData' },
  { path: '/server-api',    label: 'server-api.vue',       desc: 'Server routes' },
  { path: '/state',         label: 'state.vue',            desc: 'useState' },
  { path: '/layouts-demo',  label: 'layouts-demo.vue',     desc: 'Layouts' },
  { path: '/plugins-demo',  label: 'plugins-demo.vue',     desc: 'Plugins' },
  { path: '/catch-all/foo', label: '[...slug].vue',        desc: 'Catch-all rute' },
  { path: '/posts/2',       label: 'posts/[id].vue',       desc: 'Dynamisk rute' },
]
</script>

<template>
  <div>
    <h1 class="page-title">Filbaseret Routing</h1>
    <p class="page-subtitle">
      Nuxt 3 genererer automatisk routes fra <code>pages/</code>. Ingen router-config nødvendig.
    </p>

    <!-- Live route-info -->
    <section class="section">
      <h2 class="section-title">🔍 Aktuel rute (live)</h2>
      <div class="result-box">
        <div v-for="(val, key) in routeInfo" :key="key" class="route-row">
          <span class="route-key">{{ key }}:</span>
          <span class="route-val">{{ JSON.stringify(val) }}</span>
        </div>
      </div>
      <div style="display:flex;gap:.5rem;margin-top:1rem;flex-wrap:wrap;">
        <button class="btn btn-ghost" @click="addQuery">+ Tilføj query-params</button>
        <button class="btn btn-ghost" @click="clearQuery">Ryd query</button>
        <button class="btn btn-ghost" @click="router.back()">← Tilbage</button>
      </div>
    </section>

    <!-- Filstruktur -->
    <section class="section">
      <h2 class="section-title">📁 pages/ → URL-mapping</h2>
      <div class="grid grid-2">
        <CodeBlock
          label="Filstruktur"
          :code='`pages/
├── <span class=&quot;str&quot;>index.vue</span>          → /
├── <span class=&quot;str&quot;>routing.vue</span>        → /routing
├── <span class=&quot;str&quot;>composables.vue</span>    → /composables
├── posts/
│   ├── <span class=&quot;str&quot;>index.vue</span>      → /posts
│   └── <span class=&quot;str&quot;>[id].vue</span>       → /posts/:id
└── <span class=&quot;str&quot;>[...slug].vue</span>      → /catch-all/*`'
        />
        <CodeBlock
          label="definePageMeta"
          :code='`<span class=&quot;cmt&quot;>// I enhver side:</span>
<span class=&quot;fn&quot;>definePageMeta</span>({
  layout: <span class=&quot;str&quot;>\'fullscreen\'</span>,   <span class=&quot;cmt&quot;>// vælg layout</span>
  middleware: <span class=&quot;str&quot;>\'auth\'</span>,  <span class=&quot;cmt&quot;>// named middleware</span>
  keepalive: <span class=&quot;kw&quot;>true</span>,       <span class=&quot;cmt&quot;>// behold komponent</span>
  pageTransition: {
    name: <span class=&quot;str&quot;>\'slide\'</span>
  }
})`'
        />
      </div>
    </section>

    <!-- NuxtLink demo -->
    <section class="section">
      <h2 class="section-title">🔗 NuxtLink – alle sider i appen</h2>
      <div class="grid grid-2">
        <NuxtLink
          v-for="r in demoRoutes"
          :key="r.path"
          :to="r.path"
          class="route-card"
          :class="{ 'route-active': route.path === r.path }"
        >
          <span class="route-file">{{ r.label }}</span>
          <span class="route-arrow">→ <code>{{ r.path }}</code></span>
          <span class="route-desc">{{ r.desc }}</span>
        </NuxtLink>
      </div>
    </section>

    <!-- Route typer -->
    <section class="section">
      <h2 class="section-title">📖 Route-typer</h2>
      <div class="grid grid-3">
        <FeatureCard icon="📄" title="Statisk rute" desc="pages/about.vue → /about" badge="Simpel" />
        <FeatureCard icon="🔑" title="Dynamisk rute" desc="pages/posts/[id].vue → /posts/:id" badge="[param]" />
        <FeatureCard icon="🌐" title="Catch-all rute" desc="pages/[...slug].vue → matcher alt" badge="[...slug]" />
        <FeatureCard icon="📂" title="Nested routes" desc="Mapper = URL-segment med layout" badge="Mappe" />
        <FeatureCard icon="🔒" title="Middleware" desc="definePageMeta({ middleware: 'auth' })" badge="Route guard" />
        <FeatureCard icon="⚡" title="Prefetching" desc="NuxtLink prefetcher automatisk ved hover" badge="Performance" />
      </div>
    </section>
  </div>
</template>

<style scoped>
code {
  background: var(--color-surface-2);
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
  font-size: 0.82rem;
  font-family: var(--font-mono);
}

.route-row {
  display: flex;
  gap: 0.75rem;
  padding: 0.25rem 0;
  border-bottom: 1px solid var(--color-border);
  font-size: 0.85rem;
}
.route-row:last-child { border-bottom: none; }
.route-key { color: var(--color-accent); min-width: 80px; font-weight: 600; }
.route-val { color: var(--color-primary); word-break: break-all; }

.route-card {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 0.75rem 1rem;
  text-decoration: none;
  transition: all 0.15s;
}
.route-card:hover { border-color: var(--color-primary); text-decoration: none; }
.route-card.route-active { border-color: var(--color-primary); background: rgba(0,220,130,0.08); }
.route-file { font-family: var(--font-mono); font-size: 0.82rem; color: var(--color-primary); font-weight: 600; }
.route-arrow { font-size: 0.78rem; color: var(--color-text-muted); }
.route-arrow code { background: none; padding: 0; font-size: 0.78rem; }
.route-desc { font-size: 0.75rem; color: var(--color-text-dim); }
</style>

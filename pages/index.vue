<script setup lang="ts">
// useHead: Sæt <head>-metadata per side (auto-importeret)
useHead({
  title: 'Nuxt 3 Demo – Forside',
  meta: [{ name: 'description', content: 'Selvdokumenterende demonstration af Nuxt 3' }],
})

// useSeoMeta: Typesikker SEO-helper
useSeoMeta({
  ogTitle: 'Nuxt 3 Demo',
  ogDescription: 'En selvdokumenterende demonstration af Nuxt 3 funktioner',
})

// useRuntimeConfig: Hent konfiguration fra nuxt.config.ts
const config = useRuntimeConfig()

// useFetch: Hent data fra vores egen API (SSR + client)
const { data: featuresData, status } = await useFetch('/api/features')

const features = [
  { icon: '🗺️', title: 'Filbaseret Routing', desc: 'Sider oprettes automatisk ud fra filer i pages/. Ingen router-konfiguration.', badge: 'pages/', to: '/routing' },
  { icon: '🔁', title: 'Composables', desc: 'useState, useAsyncData, useFetch og egne composables med auto-import.', badge: 'composables/', to: '/composables' },
  { icon: '📡', title: 'Data Fetching', desc: 'SSR-kompatibel datafetching med useFetch og useAsyncData.', badge: 'useFetch', to: '/data-fetching' },
  { icon: '⚙️', title: 'Server API (Nitro)', desc: 'Type-sikre API-endpoints i server/api/ – kører i Nitro runtime.', badge: 'server/api/', to: '/server-api' },
  { icon: '🗂️', title: 'State Management', desc: 'SSR-sikker delt tilstand med useState() på tværs af komponenter.', badge: 'useState', to: '/state' },
  { icon: '🧩', title: 'Layouts', desc: 'Genanvendelige sidelayouts med NuxtLayout og definePageMeta.', badge: 'layouts/', to: '/layouts-demo' },
  { icon: '🔌', title: 'Plugins', desc: 'Client/server plugins med provide() til globale hjælpefunktioner.', badge: 'plugins/', to: '/plugins-demo' },
  { icon: '🔒', title: 'Middleware', desc: 'Route-middleware og global middleware til navigation og autentificering.', badge: 'middleware/', to: '/routing' },
]
</script>

<template>
  <div class="home-page">
    <!-- Hero -->
    <section class="hero section">
      <div class="hero-badge">
        <span class="badge badge-green">● LIVE Demo</span>
        <span class="badge badge-blue">Nuxt 3 · Nitro · Vue 3</span>
      </div>
      <h1 class="page-title">Nuxt 3 Demonstration</h1>
      <p class="page-subtitle">
        En selvdokumenterende applikation: hvert element på siden <em>bruger</em> den funktion den forklarer.
      </p>

      <!-- RuntimeConfig vist live -->
      <div class="hero-meta">
        <span class="pill">App: {{ config.public.appName }}</span>
        <span class="pill">Version: {{ config.public.version }}</span>
        <span class="pill">Status: {{ status }}</span>
      </div>

      <div class="hero-actions">
        <NuxtLink to="/routing" class="btn btn-primary">Start tour →</NuxtLink>
        <NuxtLink to="/server-api" class="btn btn-outline">Se Server API</NuxtLink>
      </div>
    </section>

    <!-- Kodeeksempel: Hvordan denne side er bygget -->
    <section class="section">
      <h2 class="section-title">⚡ Hvad sker der på denne side?</h2>
      <div class="grid grid-2">
        <div>
          <CodeBlock
            label="pages/index.vue (script)"
            :code='`<span class=&quot;kw&quot;>useHead</span>({ title: <span class=&quot;str&quot;>\'Nuxt 3 Demo\'</span> })
<span class=&quot;kw&quot;>useSeoMeta</span>({ ogTitle: <span class=&quot;str&quot;>\'Nuxt 3 Demo\'</span> })
<span class=&quot;kw&quot;>const</span> config = <span class=&quot;fn&quot;>useRuntimeConfig</span>()
<span class=&quot;kw&quot;>const</span> { data } = <span class=&quot;kw&quot;>await</span> <span class=&quot;fn&quot;>useFetch</span>(<span class=&quot;str&quot;>\'/api/features\'</span>)`'
          />
        </div>
        <div>
          <CodeBlock
            label="nuxt.config.ts"
            :code='`<span class=&quot;fn&quot;>defineNuxtConfig</span>({
  runtimeConfig: {
    <span class=&quot;attr&quot;>apiSecret</span>: <span class=&quot;str&quot;>\'server-only\'</span>,
    public: {
      <span class=&quot;attr&quot;>appName</span>: <span class=&quot;str&quot;>\'Nuxt 3 Demo\'</span>,
    }
  }
})`'
          />
        </div>
      </div>
    </section>

    <!-- Feature grid -->
    <section class="section">
      <h2 class="section-title">🚀 Kernefunktioner</h2>
      <div class="grid grid-3">
        <FeatureCard
          v-for="f in features"
          :key="f.title"
          :icon="f.icon"
          :title="f.title"
          :desc="f.desc"
          :badge="f.badge"
          badge-type="green"
          :to="f.to"
        />
      </div>
    </section>

    <!-- Live API respons -->
    <section class="section">
      <h2 class="section-title">📡 Live API-respons fra /api/features</h2>
      <p style="color: var(--color-text-muted); margin-bottom: 1rem; font-size: 0.9rem;">
        Denne data er hentet med <code>useFetch('/api/features')</code> – SSR-renderet og hydreret på klienten.
      </p>
      <div v-if="featuresData" class="grid grid-2">
        <div
          v-for="cat in featuresData.features"
          :key="cat.category"
          class="card"
        >
          <h3 class="card-title">{{ cat.category }}</h3>
          <ul class="feature-list">
            <li v-for="item in cat.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero { text-align: center; padding: 3rem 0 2rem; }
.hero-badge { display: flex; gap: 0.5rem; justify-content: center; margin-bottom: 1.5rem; flex-wrap: wrap; }
.hero-meta  { display: flex; gap: 0.5rem; justify-content: center; margin: 1rem 0 1.5rem; flex-wrap: wrap; }
.hero-actions { display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap; }

.feature-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  margin-top: 0.5rem;
}
.feature-list li {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  padding-left: 1rem;
  position: relative;
}
.feature-list li::before {
  content: '✓';
  color: var(--color-primary);
  position: absolute;
  left: 0;
  font-size: 0.75rem;
}

code {
  background: var(--color-surface-2);
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
  font-size: 0.82rem;
  font-family: var(--font-mono);
}
</style>

<script setup lang="ts">
useHead({
  title: 'Nuxt 3 Demo – Selvdokumenterende demonstration',
})
useSeoMeta({
  ogTitle:       'Nuxt 3 Demo',
  ogDescription: 'En selvdokumenterende demonstration af alle Nuxt 3 funktioner',
})

const config    = useRuntimeConfig()
const appConfig = useAppConfig()

const { data: featuresData, status } = await useFetch('/api/features')

const featureGroups = [
  {
    label: 'Grundlag',
    color: 'green',
    features: [
      { icon: '🗺️', title: 'Filbaseret Routing',  desc: 'Statisk, dynamisk, catch-all, nested, middleware.',          to: '/routing' },
      { icon: '🔁', title: 'Composables',          desc: 'useState, auto-import, custom composables, Vue 3 Composition API.', to: '/composables' },
      { icon: '📡', title: 'Data Fetching',        desc: 'useFetch, useAsyncData, useLazyFetch, $fetch.',              to: '/data-fetching' },
      { icon: '🗂️', title: 'State Management',    desc: 'useState, delt SSR-sikker state, shopping cart demo.',       to: '/state' },
    ],
  },
  {
    label: 'Server & API (Nitro)',
    color: 'orange',
    features: [
      { icon: '⚙️', title: 'Server API',        desc: 'Nitro routes, readBody, createError, getRouterParam.',   to: '/server-api' },
      { icon: '🔧', title: 'Avanceret Server',  desc: 'getQuery, multipart upload, server/routes/, caching.',   to: '/server-advanced' },
      { icon: '📺', title: 'Realtime SSE',      desc: 'Server-Sent Events med createEventStream() fra h3.',     to: '/realtime' },
      { icon: '🍪', title: 'Cookies & Storage', desc: 'useCookie(), Nitro useStorage(), setCookie/getCookie.',  to: '/cookies-storage' },
    ],
  },
  {
    label: 'UI & App',
    color: 'blue',
    features: [
      { icon: '✨', title: 'UI Features',      desc: 'Page transitions, lazy-load, ClientOnly, NuxtErrorBoundary.', to: '/ui-features' },
      { icon: '🧩', title: 'Layouts',          desc: 'default.vue, fullscreen, definePageMeta, named slots.',       to: '/layouts-demo' },
      { icon: '🔌', title: 'Plugins',          desc: 'defineNuxtPlugin, provide(), .client.ts/.server.ts.',          to: '/plugins-demo' },
      { icon: '⚙️', title: 'App Config',      desc: 'app.config.ts, useAppConfig, updateAppConfig, Route Rules.',   to: '/app-config' },
    ],
  },
  {
    label: 'Moduler',
    color: 'purple',
    features: [
      { icon: '🍍', title: 'Pinia',       desc: 'Options & Setup stores, storeToRefs, getters, actions.',           to: '/pinia-demo' },
      { icon: '🛠️', title: 'VueUse',     desc: '200+ composables: useLocalStorage, useMouse, useClipboard...',     to: '/vueuse-demo' },
      { icon: '🖼️', title: 'Billeder',   desc: 'NuxtImg, NuxtPicture, WebP/AVIF, providers, lazy loading.',       to: '/image-demo' },
      { icon: '🚀', title: 'Adv. Fetch', desc: 'transform, pick, watch, callOnce, $fetch.create, AbortController.', to: '/advanced-fetching' },
    ],
  },
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="hero section">
      <div class="hero-badges">
        <span class="badge badge-green">● {{ status === 'success' ? 'Live' : 'Starter...' }}</span>
        <span class="badge badge-blue">Nuxt 3 · Nitro · Vue 3</span>
        <span class="badge badge-purple">Pinia · VueUse · @nuxt/image</span>
      </div>

      <h1 class="page-title">Nuxt 3 Demo</h1>
      <p class="page-subtitle">
        En <strong>selvdokumenterende</strong> applikation: hvert element <em>bruger</em> den funktion det forklarer.
        Frontenden viser hvad man kan – backenden gør det.
      </p>

      <div class="hero-meta">
        <span class="pill">{{ appConfig.meta.author }}</span>
        <span class="pill">v{{ config.public.version }}</span>
        <span class="pill">{{ featureGroups.length * 4 }} demos</span>
        <span class="pill">16 sider</span>
      </div>

      <div class="hero-actions">
        <NuxtLink to="/routing"   class="btn btn-primary">Start tour →</NuxtLink>
        <NuxtLink to="/realtime"  class="btn btn-outline">Live SSE demo</NuxtLink>
        <NuxtLink to="/pinia-demo" class="btn btn-ghost">Pinia demo</NuxtLink>
      </div>
    </section>

    <!-- Kode der driver denne side -->
    <section class="section">
      <h2 class="section-title">⚡ Hvad bruger denne side?</h2>
      <div class="grid grid-2">
        <CodeBlock
          label="pages/index.vue"
          :code='`<span class=&quot;fn&quot;>useHead</span>({ title: <span class=&quot;str&quot;>\'Nuxt 3 Demo\'</span> })
<span class=&quot;fn&quot;>useSeoMeta</span>({ ogTitle: <span class=&quot;str&quot;>\'...\'</span> })
<span class=&quot;kw&quot;>const</span> config    = <span class=&quot;fn&quot;>useRuntimeConfig</span>()
<span class=&quot;kw&quot;>const</span> appConfig = <span class=&quot;fn&quot;>useAppConfig</span>()
<span class=&quot;kw&quot;>const</span> { data }  = <span class=&quot;kw&quot;>await</span> <span class=&quot;fn&quot;>useFetch</span>(<span class=&quot;str&quot;>\'/api/features\'</span>)`'
        />
        <CodeBlock
          label="nuxt.config.ts"
          :code='`<span class=&quot;fn&quot;>defineNuxtConfig</span>({
  modules: [<span class=&quot;str&quot;>\'@pinia/nuxt\'</span>, <span class=&quot;str&quot;>\'@vueuse/nuxt\'</span>, <span class=&quot;str&quot;>\'@nuxt/image\'</span>],
  app: {
    pageTransition: { name: <span class=&quot;str&quot;>\'page\'</span>, mode: <span class=&quot;str&quot;>\'out-in\'</span> },
  },
  routeRules: {
    <span class=&quot;str&quot;>\'/\'</span>:             { prerender: <span class=&quot;kw&quot;>true</span> },
    <span class=&quot;str&quot;>\'/api/features\'</span>: { swr: <span class=&quot;num&quot;>10</span> },
  },
})`'
        />
      </div>
    </section>

    <!-- Feature groups -->
    <div v-for="group in featureGroups" :key="group.label" class="section">
      <h2 class="section-title">
        <span :class="`badge badge-${group.color}`">{{ group.label }}</span>
      </h2>
      <div class="grid grid-2">
        <FeatureCard
          v-for="f in group.features"
          :key="f.title"
          :icon="f.icon"
          :title="f.title"
          :desc="f.desc"
          :to="f.to"
          :badge-type="group.color as any"
          :badge="f.to.replace('/', '')"
        />
      </div>
    </div>

    <!-- Live API -->
    <section class="section">
      <h2 class="section-title">📡 Live /api/features (SSR-renderet + SWR cache 10s)</h2>
      <div v-if="featuresData" class="grid grid-3">
        <div v-for="cat in featuresData.features" :key="cat.category" class="card">
          <h3 class="card-title">{{ cat.category }}</h3>
          <ul class="check-list">
            <li v-for="item in cat.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero { text-align: center; padding: 3rem 0 2rem; }
.hero-badges { display: flex; gap: .5rem; justify-content: center; margin-bottom: 1.5rem; flex-wrap: wrap; }
.hero-meta   { display: flex; gap: .5rem; justify-content: center; margin: 1rem 0 1.5rem; flex-wrap: wrap; }
.hero-actions { display: flex; gap: .75rem; justify-content: center; flex-wrap: wrap; }

.check-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.82rem;
  color: var(--color-text-muted);
}
.check-list li { padding-left: 1rem; position: relative; }
.check-list li::before { content: '✓'; color: var(--color-primary); position: absolute; left: 0; font-size: 0.72rem; }
</style>

<script setup lang="ts">
/**
 * App Config & Route Rules siden demonstrerer:
 * - app.config.ts + useAppConfig()
 * - updateAppConfig() – reaktiv runtime-opdatering
 * - Forskel fra useRuntimeConfig()
 * - Route Rules i nuxt.config.ts (routeRules)
 * - defineRouteRules() per side
 * - Hybrid rendering: SSR, SSG, ISR, SWR, SPA
 */

// defineRouteRules: Samme som routeRules i nuxt.config, men per side
defineRouteRules({
  // Denne side er SSR (standard)
  ssr: true,
})

useHead({ title: 'Nuxt 3 Demo – App Config & Route Rules' })

// useAppConfig(): Reaktiv adgang til app.config.ts
const appConfig = useAppConfig()

// updateAppConfig(): Opdater config runtime (reaktivt!)
const toggleAnimations = () => {
  updateAppConfig({ features: { animations: !appConfig.features.animations } })
}
const toggleDarkMode = () => {
  updateAppConfig({ features: { darkMode: !appConfig.features.darkMode } })
}
const toggleDevBanner = () => {
  updateAppConfig({ features: { devBanner: !appConfig.features.devBanner } })
}

// Sammenligning med runtimeConfig
const runtimeConfig = useRuntimeConfig()

const renderingModes = [
  { mode: 'SSR',  rule: "{ ssr: true }",          desc: 'Renderes på serveren ved hvert request. Standard.',              badge: 'green' },
  { mode: 'SSG',  rule: "{ prerender: true }",     desc: 'Pre-renderes ved build til statisk HTML. Ingen server krævet.', badge: 'blue' },
  { mode: 'ISR',  rule: "{ isr: 60 }",             desc: 'Incremental Static Regeneration. Caches i N sekunder.',         badge: 'purple' },
  { mode: 'SWR',  rule: "{ swr: 10 }",             desc: 'Stale-While-Revalidate. Server-cached respons.',                badge: 'orange' },
  { mode: 'SPA',  rule: "{ ssr: false }",          desc: 'Client-side only. Ingen SSR for denne rute.',                   badge: 'red' },
  { mode: 'Redirect', rule: "{ redirect: '/ny' }", desc: 'Viderestil til anden URL.',                                    badge: 'blue' },
]
</script>

<template>
  <div>
    <h1 class="page-title">App Config & Route Rules</h1>
    <p class="page-subtitle">
      <code>app.config.ts</code> er hot-reloadbar app-konfiguration. Route Rules styrer hybrid rendering per URL.
    </p>

    <!-- Live updateAppConfig demo -->
    <section class="section">
      <h2 class="section-title">🔧 useAppConfig() + updateAppConfig() – live</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Feature Flags (fra app.config.ts)</div>
          <div class="toggle-list">
            <div class="toggle-row">
              <span>features.animations</span>
              <button
                :class="`btn btn-${appConfig.features.animations ? 'primary' : 'ghost'}`"
                style="padding:.3rem .8rem;font-size:.8rem;"
                @click="toggleAnimations"
              >{{ appConfig.features.animations ? 'ON' : 'OFF' }}</button>
            </div>
            <div class="toggle-row">
              <span>features.darkMode</span>
              <button
                :class="`btn btn-${appConfig.features.darkMode ? 'primary' : 'ghost'}`"
                style="padding:.3rem .8rem;font-size:.8rem;"
                @click="toggleDarkMode"
              >{{ appConfig.features.darkMode ? 'ON' : 'OFF' }}</button>
            </div>
            <div class="toggle-row">
              <span>features.devBanner</span>
              <button
                :class="`btn btn-${appConfig.features.devBanner ? 'primary' : 'ghost'}`"
                style="padding:.3rem .8rem;font-size:.8rem;"
                @click="toggleDevBanner"
              >{{ appConfig.features.devBanner ? 'ON' : 'OFF' }}</button>
            </div>
          </div>
          <p class="card-desc" style="margin-top:.75rem;">
            Ændringer er <strong>reaktive</strong> – hele appen opdateres øjeblikkeligt uden reload.
          </p>
        </div>
        <CodeBlock
          label="app.config.ts"
          :code='`<span class=&quot;kw&quot;>export default</span> <span class=&quot;fn&quot;>defineAppConfig</span>({
  ui: {
    primary: <span class=&quot;str&quot;>\'#00dc82\'</span>,
    radius:  <span class=&quot;str&quot;>\'10px\'</span>,
  },
  features: {
    darkMode:   <span class=&quot;kw&quot;>true</span>,
    animations: <span class=&quot;kw&quot;>true</span>,
    devBanner:  <span class=&quot;kw&quot;>true</span>,
  },
  nav: { brand: <span class=&quot;str&quot;>\'Nuxt 3 Demo\'</span> }
})

<span class=&quot;cmt&quot;>// I komponent:</span>
<span class=&quot;kw&quot;>const</span> config = <span class=&quot;fn&quot;>useAppConfig</span>()
<span class=&quot;fn&quot;>updateAppConfig</span>({ features: { darkMode: <span class=&quot;kw&quot;>false</span> } })`'
        />
      </div>
    </section>

    <!-- Live state af appConfig -->
    <section class="section">
      <h2 class="section-title">📊 Aktuel appConfig state</h2>
      <div class="result-box">
        <pre>{{ JSON.stringify(appConfig, null, 2) }}</pre>
      </div>
    </section>

    <!-- Sammenligning: appConfig vs runtimeConfig -->
    <section class="section">
      <h2 class="section-title">⚖️ app.config.ts vs runtimeConfig</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">app.config.ts</div>
          <ul class="feature-list">
            <li>Reaktiv (updateAppConfig)</li>
            <li>Hot-reload i dev</li>
            <li>TypeScript auto-completion</li>
            <li>Ingen env-variabel support</li>
            <li>Altid public (client+server)</li>
            <li>Til UI, feature flags, metadata</li>
          </ul>
          <div class="result-box" style="margin-top:.75rem;font-size:.78rem;">
            appConfig.meta.author: {{ appConfig.meta.author }}<br>
            appConfig.ui.primary: {{ appConfig.ui.primary }}
          </div>
        </div>
        <div class="card">
          <div class="card-title">runtimeConfig</div>
          <ul class="feature-list">
            <li>Ikke reaktiv</li>
            <li>Overskrides af env-variabler</li>
            <li>Server-only keys (private)</li>
            <li>Til API-nøgler, hemmeligheder</li>
            <li>Manuel TypeScript typing</li>
            <li>Til infrastruktur-konfiguration</li>
          </ul>
          <div class="result-box" style="margin-top:.75rem;font-size:.78rem;">
            runtimeConfig.public.appName: {{ runtimeConfig.public.appName }}<br>
            runtimeConfig.apiSecret: [server-only]
          </div>
        </div>
      </div>
    </section>

    <!-- Route Rules -->
    <section class="section">
      <h2 class="section-title">🗺️ Route Rules – Hybrid Rendering</h2>
      <p style="color:var(--color-text-muted);margin-bottom:1rem;font-size:.9rem;">
        Nuxt 3 kan rendere <em>forskellige sider på forskellige måder</em> i samme app.
        Konfigureres i <code>nuxt.config.ts → routeRules</code>.
      </p>
      <div class="grid grid-2">
        <div class="rr-table">
          <div v-for="rm in renderingModes" :key="rm.mode" class="rr-row">
            <span :class="`badge badge-${rm.badge}`" style="min-width:70px;justify-content:center;">{{ rm.mode }}</span>
            <div class="rr-info">
              <code class="rr-rule">{{ rm.rule }}</code>
              <p class="rr-desc">{{ rm.desc }}</p>
            </div>
          </div>
        </div>
        <CodeBlock
          label="nuxt.config.ts – routeRules"
          :code='`<span class=&quot;fn&quot;>defineNuxtConfig</span>({
  routeRules: {
    <span class=&quot;cmt&quot;>// SSG: pre-render forsiden</span>
    <span class=&quot;str&quot;>\'/\'</span>:             { prerender: <span class=&quot;kw&quot;>true</span> },
    <span class=&quot;cmt&quot;>// SWR: cache API 10 sek</span>
    <span class=&quot;str&quot;>\'/api/features\'</span>: { swr: <span class=&quot;num&quot;>10</span> },
    <span class=&quot;cmt&quot;>// ISR: posts caches 60 sek</span>
    <span class=&quot;str&quot;>\'/posts/**\'</span>:      { isr: <span class=&quot;num&quot;>60</span> },
    <span class=&quot;cmt&quot;>// Redirect</span>
    <span class=&quot;str&quot;>\'/old-demo\'</span>:      { redirect: <span class=&quot;str&quot;>\'/\'</span> },
    <span class=&quot;cmt&quot;>// Custom headers</span>
    <span class=&quot;str&quot;>\'/api/**\'</span>: { headers: { <span class=&quot;str&quot;>\'x-powered-by\'</span>: <span class=&quot;str&quot;>\'Nitro\'</span> } }
  }
})`'
        />
      </div>
    </section>

    <!-- defineRouteRules -->
    <section class="section">
      <h2 class="section-title">📄 defineRouteRules() – per side</h2>
      <CodeBlock
        label="Alternativ: direkte i siden"
        :code='`<span class=&quot;cmt&quot;>// pages/app-config.vue (denne side)</span>
<span class=&quot;fn&quot;>defineRouteRules</span>({
  ssr: <span class=&quot;kw&quot;>true</span>  <span class=&quot;cmt&quot;>// Eksplicit SSR</span>
})

<span class=&quot;cmt&quot;>// pages/om-os.vue (eksempel)</span>
<span class=&quot;fn&quot;>defineRouteRules</span>({
  prerender: <span class=&quot;kw&quot;>true</span>  <span class=&quot;cmt&quot;>// SSG – pre-renderes ved build</span>
})

<span class=&quot;cmt&quot;>// pages/dashboard.vue (eksempel)</span>
<span class=&quot;fn&quot;>defineRouteRules</span>({
  ssr: <span class=&quot;kw&quot;>false</span>  <span class=&quot;cmt&quot;>// SPA – kun client-side</span>
})`'
      />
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

.toggle-list { display: flex; flex-direction: column; gap: 0.5rem; }
.toggle-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--color-border);
  font-size: 0.88rem;
}

.feature-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.83rem;
  color: var(--color-text-muted);
}
.feature-list li { padding-left: 1rem; position: relative; }
.feature-list li::before { content: '✓'; color: var(--color-primary); position: absolute; left: 0; font-size: 0.75rem; }

.rr-table { display: flex; flex-direction: column; gap: 0.5rem; }
.rr-row { display: flex; gap: 0.75rem; align-items: flex-start; padding: 0.5rem 0; border-bottom: 1px solid var(--color-border); }
.rr-info { display: flex; flex-direction: column; gap: 0.2rem; }
.rr-rule { font-family: var(--font-mono); font-size: 0.78rem; color: var(--color-accent); background: none; padding: 0; }
.rr-desc { font-size: 0.78rem; color: var(--color-text-muted); }
</style>

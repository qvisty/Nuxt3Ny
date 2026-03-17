<script setup lang="ts">
/**
 * Plugins-siden demonstrerer:
 * - plugins/demo.client.ts (client-only)
 * - defineNuxtPlugin + provide
 * - useNuxtApp().$xxx
 * - Plugin hooks (app:mounted osv.)
 */
useHead({ title: 'Nuxt 3 Demo – Plugins' })

// useNuxtApp: Hent Nuxt app-instansen med alle provides
const { $hello, $timestamp } = useNuxtApp()

const name = ref('Verden')
const greeting = computed(() => $hello?.(name.value) ?? 'Plugin ikke tilgængeligt (SSR)')
const ts = ref($timestamp?.() ?? 'N/A')

const refreshTs = () => { ts.value = $timestamp?.() ?? 'N/A' }
</script>

<template>
  <div>
    <h1 class="page-title">Plugins</h1>
    <p class="page-subtitle">
      Plugins udvider Nuxt med globale funktioner, biblioteker og tilpasset opstartslogik.
    </p>

    <!-- Plugin provide demo -->
    <section class="section">
      <h2 class="section-title">🔌 Plugin provide() – live demo</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">$hello() fra demo.client.ts</div>
          <input v-model="name" class="demo-input" placeholder="Dit navn" />
          <div class="result-box" style="margin-top:.75rem;">{{ greeting }}</div>
          <p class="card-desc" style="margin-top:.5rem;">
            Tilgængelig via <code>useNuxtApp().$hello(name)</code>
          </p>
        </div>
        <div class="card">
          <div class="card-title">$timestamp() fra demo.client.ts</div>
          <div class="result-box">{{ ts }}</div>
          <button class="btn btn-ghost" style="margin-top:.75rem;" @click="refreshTs">↻ Opdater</button>
          <p class="card-desc" style="margin-top:.5rem;">
            Tilgængelig via <code>useNuxtApp().$timestamp()</code>
          </p>
        </div>
      </div>
    </section>

    <!-- Kodeeksempel -->
    <section class="section">
      <h2 class="section-title">📝 Plugin-kode</h2>
      <div class="grid grid-2">
        <CodeBlock
          label="plugins/demo.client.ts"
          :code='`<span class=&quot;cmt&quot;>// .client.ts = kun i browseren</span>
<span class=&quot;cmt&quot;>// .server.ts = kun på serveren</span>
<span class=&quot;cmt&quot;>// (ingen suffiks) = begge steder</span>

<span class=&quot;kw&quot;>export default</span> <span class=&quot;fn&quot;>defineNuxtPlugin</span>(() => {
  <span class=&quot;kw&quot;>return</span> {
    provide: {
      <span class=&quot;fn&quot;>hello</span>: (name: string) =>
        \`Hej \${name} fra plugin! 👋\`,
      <span class=&quot;fn&quot;>timestamp</span>: () =>
        <span class=&quot;kw&quot;>new</span> Date().<span class=&quot;fn&quot;>toLocaleString</span>(<span class=&quot;str&quot;>\'da-DK\'</span>),
    }
  }
})`'
        />
        <CodeBlock
          label="Brug i komponent/side"
          :code='`<span class=&quot;cmt&quot;>// useNuxtApp() giver adgang til plugin-provides</span>
<span class=&quot;kw&quot;>const</span> { <span class=&quot;attr&quot;>$hello</span>, <span class=&quot;attr&quot;>$timestamp</span> } = <span class=&quot;fn&quot;>useNuxtApp</span>()

<span class=&quot;cmt&quot;>// Brug direkte</span>
$hello(<span class=&quot;str&quot;>\'Anders\'</span>)
<span class=&quot;cmt&quot;>// → "Hej Anders fra plugin! 👋"</span>

$timestamp()
<span class=&quot;cmt&quot;>// → "17.3.2026 kl. 14.32.11"</span>`'
        />
      </div>
    </section>

    <!-- Plugin-typer -->
    <section class="section">
      <h2 class="section-title">🗂️ Plugin-typer og hooks</h2>
      <div class="grid grid-3">
        <FeatureCard
          icon="🌐"
          title="Universal Plugin"
          desc="Kører på både server og client. Ingen fil-suffiks. Bruges til shared utilities."
          badge="(ingen suffiks)"
          badge-type="blue"
        />
        <FeatureCard
          icon="💻"
          title="Client Plugin"
          desc="Kører kun i browseren. Perfekt til tredjeparts-biblioteker som charts, analytics."
          badge=".client.ts"
          badge-type="green"
        />
        <FeatureCard
          icon="⚙️"
          title="Server Plugin"
          desc="Kører kun på serveren. Database-forbindelser, server-side initializering."
          badge=".server.ts"
          badge-type="purple"
        />
      </div>

      <CodeBlock
        style="margin-top:1rem;"
        label="Plugin med app hooks"
        :code='`<span class=&quot;kw&quot;>export default</span> <span class=&quot;fn&quot;>defineNuxtPlugin</span>((nuxtApp) => {
  <span class=&quot;cmt&quot;>// Hook: kører når Vue app er mounted</span>
  nuxtApp.<span class=&quot;fn&quot;>hook</span>(<span class=&quot;str&quot;>\'app:mounted\'</span>, () => {
    console.<span class=&quot;fn&quot;>log</span>(<span class=&quot;str&quot;>\'App er mounted!\'</span>)
  })

  <span class=&quot;cmt&quot;>// Hook: kører ved hver route-ændring</span>
  nuxtApp.<span class=&quot;fn&quot;>hook</span>(<span class=&quot;str&quot;>\'page:finish\'</span>, () => {
    <span class=&quot;cmt&quot;>// Fx: analytics tracking</span>
  })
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

.demo-input {
  width: 100%;
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 0.6rem 0.9rem;
  color: var(--color-text);
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.15s;
}
.demo-input:focus { border-color: var(--color-primary); }
</style>

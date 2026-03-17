<script setup lang="ts">
/**
 * Layouts-siden demonstrerer:
 * - layouts/default.vue (aktiv nu)
 * - layouts/fullscreen.vue (alternativt)
 * - definePageMeta({ layout: '...' })
 * - NuxtLayout med named slots
 * - app.vue som rod
 */
useHead({ title: 'Nuxt 3 Demo – Layouts' })
</script>

<template>
  <div>
    <h1 class="page-title">Layouts</h1>
    <p class="page-subtitle">
      Layouts er skabeloner der wrapper sideindhold. Nuxt 3 bruger <code>layouts/default.vue</code> automatisk.
    </p>

    <!-- Hvad er et layout -->
    <section class="section">
      <h2 class="section-title">🧩 Hvordan layouts fungerer</h2>
      <div class="grid grid-2">
        <CodeBlock
          label="app.vue (rod)"
          :code='`<span class=&quot;tag&quot;>&lt;template&gt;</span>
  <span class=&quot;cmt&quot;>&lt;!-- NuxtLayout wrapper alle sider --&gt;</span>
  <span class=&quot;tag&quot;>&lt;NuxtLayout&gt;</span>
    <span class=&quot;cmt&quot;>&lt;!-- NuxtPage renderer aktuel side --&gt;</span>
    <span class=&quot;tag&quot;>&lt;NuxtPage /&gt;</span>
  <span class=&quot;tag&quot;>&lt;/NuxtLayout&gt;</span>
<span class=&quot;tag&quot;>&lt;/template&gt;</span>`'
        />
        <CodeBlock
          label="layouts/default.vue"
          :code='`<span class=&quot;tag&quot;>&lt;template&gt;</span>
  <span class=&quot;tag&quot;>&lt;div&gt;</span>
    <span class=&quot;tag&quot;>&lt;AppNavBar /&gt;</span>
    <span class=&quot;tag&quot;>&lt;main&gt;</span>
      <span class=&quot;cmt&quot;>&lt;!-- slot: her indsættes siden --&gt;</span>
      <span class=&quot;tag&quot;>&lt;slot /&gt;</span>
    <span class=&quot;tag&quot;>&lt;/main&gt;</span>
    <span class=&quot;tag&quot;>&lt;footer&gt;</span>...<span class=&quot;tag&quot;>&lt;/footer&gt;</span>
  <span class=&quot;tag&quot;>&lt;/div&gt;</span>
<span class=&quot;tag&quot;>&lt;/template&gt;</span>`'
        />
      </div>
    </section>

    <!-- Layout-vælger -->
    <section class="section">
      <h2 class="section-title">🔀 Skift layout med definePageMeta</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Tilgængelige layouts</div>
          <div class="layout-list">
            <div class="layout-item active">
              <span class="layout-name">default</span>
              <span class="badge badge-green">Aktiv nu</span>
              <p class="layout-desc">Med navbar og footer</p>
            </div>
            <div class="layout-item">
              <span class="layout-name">fullscreen</span>
              <NuxtLink to="/fullscreen-demo" class="btn btn-ghost" style="padding:.25rem .6rem;font-size:.78rem;">
                Prøv →
              </NuxtLink>
              <p class="layout-desc">Uden navbar – centreret indhold</p>
            </div>
          </div>
        </div>
        <CodeBlock
          label="Vælg layout per side"
          :code='`<span class=&quot;cmt&quot;>// I en side:</span>
<span class=&quot;fn&quot;>definePageMeta</span>({
  layout: <span class=&quot;str&quot;>\'fullscreen\'</span>  <span class=&quot;cmt&quot;>// Bruger layouts/fullscreen.vue</span>
})

<span class=&quot;cmt&quot;>// Deaktiver layout helt:</span>
<span class=&quot;fn&quot;>definePageMeta</span>({
  layout: <span class=&quot;kw&quot;>false</span>
})

<span class=&quot;cmt&quot;>// Dynamisk layout:</span>
<span class=&quot;kw&quot;>const</span> layout = <span class=&quot;fn&quot;>ref</span>(<span class=&quot;str&quot;>\'default\'</span>)
<span class=&quot;fn&quot;>definePageMeta</span>({ layout })
<span class=&quot;cmt&quot;>// Skift: layout.value = \'fullscreen\'</span>`'
        />
      </div>
    </section>

    <!-- Filstruktur -->
    <section class="section">
      <h2 class="section-title">📁 Layouts i denne app</h2>
      <div class="grid grid-3">
        <FeatureCard
          icon="📄"
          title="default.vue"
          desc="Standard layout med AppNavBar og footer. Bruges automatisk af alle sider."
          badge="Auto"
          badge-type="green"
        />
        <FeatureCard
          icon="🖥️"
          title="fullscreen.vue"
          desc="Alternativt layout uden navigation. Aktiveres med definePageMeta."
          badge="Manuel"
          badge-type="purple"
        />
        <FeatureCard
          icon="➕"
          title="Tilføj dit eget"
          desc="Opret layouts/minlayout.vue og aktiver med definePageMeta({ layout: 'minlayout' })."
          badge="Custom"
          badge-type="blue"
        />
      </div>
    </section>

    <!-- Named slots -->
    <section class="section">
      <h2 class="section-title">🔲 Named Slots i layouts</h2>
      <CodeBlock
        label="Layout med named slots"
        :code='`<span class=&quot;cmt&quot;>&lt;!-- layouts/sidebar.vue --&gt;</span>
<span class=&quot;tag&quot;>&lt;template&gt;</span>
  <span class=&quot;tag&quot;>&lt;div</span> <span class=&quot;attr&quot;>class</span>=<span class=&quot;str&quot;>&quot;layout&quot;</span><span class=&quot;tag&quot;>&gt;</span>
    <span class=&quot;tag&quot;>&lt;aside&gt;</span>
      <span class=&quot;cmt&quot;>&lt;!-- Named slot --&gt;</span>
      <span class=&quot;tag&quot;>&lt;slot</span> <span class=&quot;attr&quot;>name</span>=<span class=&quot;str&quot;>&quot;sidebar&quot;</span> <span class=&quot;tag&quot;>/&gt;</span>
    <span class=&quot;tag&quot;>&lt;/aside&gt;</span>
    <span class=&quot;tag&quot;>&lt;main&gt;</span><span class=&quot;tag&quot;>&lt;slot /&gt;</span><span class=&quot;tag&quot;>&lt;/main&gt;</span>
  <span class=&quot;tag&quot;>&lt;/div&gt;</span>
<span class=&quot;tag&quot;>&lt;/template&gt;</span>

<span class=&quot;cmt&quot;>&lt;!-- I siden (page.vue) --&gt;</span>
<span class=&quot;tag&quot;>&lt;template&gt;</span>
  <span class=&quot;tag&quot;>&lt;template</span> <span class=&quot;attr&quot;>#sidebar</span><span class=&quot;tag&quot;>&gt;</span>
    &lt;p&gt;Sidebar indhold&lt;/p&gt;
  <span class=&quot;tag&quot;>&lt;/template&gt;</span>
  &lt;p&gt;Hoved-indhold&lt;/p&gt;
<span class=&quot;tag&quot;>&lt;/template&gt;</span>`'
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

.layout-list { display: flex; flex-direction: column; gap: 0.75rem; }
.layout-item {
  display: grid;
  grid-template-columns: auto auto 1fr;
  gap: 0.75rem;
  align-items: center;
  padding: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
}
.layout-item.active { border-color: var(--color-primary); background: rgba(0,220,130,0.05); }
.layout-name { font-family: var(--font-mono); font-size: 0.88rem; font-weight: 700; color: var(--color-text); }
.layout-desc { color: var(--color-text-dim); font-size: 0.78rem; grid-column: 1 / -1; margin: 0; }
</style>

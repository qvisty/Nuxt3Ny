<script setup lang="ts">
/**
 * UI Features-siden demonstrerer:
 * - Page transitions (CSS-klasser fra nuxt.config)
 * - Lazy-loadede komponenter (LazyHeavyComponent)
 * - <ClientOnly> – kun render på client
 * - <DevOnly> – kun i dev-mode
 * - <NuxtErrorBoundary> – scoped fejlhåndtering
 * - <Teleport> i Nuxt
 * - NuxtLink: prefetch, external, activeClass
 * - definePageMeta: keepalive, pageTransition
 * - <Transition> og <TransitionGroup>
 */
definePageMeta({
  keepAlive: true, // Komponenten bevares i hukommelsen ved navigation
})

useHead({ title: 'Nuxt 3 Demo – UI Features' })

// Lazy component
const showLazy = ref(false)

// NuxtErrorBoundary trigger
const throwError = ref(false)

// Transition demo
const showBox = ref(true)
const transitionName = ref<'fade' | 'slide' | 'page'>('fade')

// TransitionGroup
const listItems = ref(['Nuxt 3', 'Vue 3', 'Nitro', 'Vite'])
const addItem   = () => listItems.value.push(`Item ${Date.now() % 1000}`)
const removeItem = (i: number) => listItems.value.splice(i, 1)

// ClientOnly check
const isClient = import.meta.client
</script>

<template>
  <div>
    <h1 class="page-title">UI Features</h1>
    <p class="page-subtitle">
      Page transitions, lazy loading, ClientOnly, NuxtErrorBoundary, Teleport og mere.
    </p>

    <!-- Page transitions -->
    <section class="section">
      <h2 class="section-title">✨ Page Transitions (konfigureret i nuxt.config.ts)</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Aktive transitions</div>
          <p class="card-desc" style="margin-bottom:.75rem;">
            Naviger til en anden side og tilbage – læg mærke til fade/slide-effekten.
            Konfigureret globalt i <code>nuxt.config.ts → app.pageTransition</code>.
          </p>
          <div style="display:flex;gap:.5rem;flex-wrap:wrap;">
            <NuxtLink to="/routing"   class="btn btn-ghost">→ Routing</NuxtLink>
            <NuxtLink to="/composables" class="btn btn-ghost">→ Composables</NuxtLink>
            <NuxtLink to="/realtime" class="btn btn-ghost">→ Realtime</NuxtLink>
          </div>
        </div>
        <CodeBlock
          label="nuxt.config.ts"
          :code='`app: {
  <span class=&quot;cmt&quot;>// Globale page-transitions</span>
  pageTransition:   { name: <span class=&quot;str&quot;>\'page\'</span>, mode: <span class=&quot;str&quot;>\'out-in\'</span> },
  layoutTransition: { name: <span class=&quot;str&quot;>\'layout\'</span>, mode: <span class=&quot;str&quot;>\'out-in\'</span> },
}

<span class=&quot;cmt&quot;>// assets/css/main.css:</span>
.page-enter-active, .page-leave-active {
  transition: opacity <span class=&quot;num&quot;>0.18</span>s ease, transform <span class=&quot;num&quot;>0.18</span>s ease;
}
.page-enter-from { opacity: <span class=&quot;num&quot;>0</span>; transform: translateY(<span class=&quot;num&quot;>10</span>px); }
.page-leave-to   { opacity: <span class=&quot;num&quot;>0</span>; transform: translateY(<span class=&quot;num&quot;>-6</span>px); }

<span class=&quot;cmt&quot;>// Override per side:</span>
<span class=&quot;fn&quot;>definePageMeta</span>({ pageTransition: { name: <span class=&quot;str&quot;>\'slide\'</span> } })`'
        />
      </div>

      <!-- Transition + TransitionGroup demo -->
      <div class="grid grid-2" style="margin-top:1rem;">
        <div class="card">
          <div class="card-title">&lt;Transition&gt; – enkelt element</div>
          <div style="display:flex;gap:.5rem;margin-bottom:.75rem;flex-wrap:wrap;">
            <select v-model="transitionName" class="demo-input" style="width:auto;">
              <option value="fade">fade</option>
              <option value="slide">slide</option>
              <option value="page">page</option>
            </select>
            <button class="btn btn-ghost" @click="showBox = !showBox">Toggle</button>
          </div>
          <Transition :name="transitionName" mode="out-in">
            <div v-if="showBox" class="transition-box">
              ✓ Synlig – transition: <strong>{{ transitionName }}</strong>
            </div>
            <div v-else class="transition-box alt">
              ✗ Skjult med {{ transitionName }}
            </div>
          </Transition>
        </div>
        <div class="card">
          <div class="card-title">&lt;TransitionGroup&gt; – lister</div>
          <div style="display:flex;gap:.5rem;margin-bottom:.75rem;">
            <button class="btn btn-ghost" @click="addItem">+ Tilføj</button>
          </div>
          <TransitionGroup name="fade" tag="ul" class="tg-list">
            <li v-for="(item, i) in listItems" :key="item" class="tg-item">
              {{ item }}
              <button class="tg-remove" @click="removeItem(i)">✕</button>
            </li>
          </TransitionGroup>
        </div>
      </div>
    </section>

    <!-- Lazy components -->
    <section class="section">
      <h2 class="section-title">⚡ Lazy-loadede komponenter</h2>
      <div class="grid grid-2">
        <div>
          <p class="card-desc" style="margin-bottom:.75rem;">
            <code>&lt;LazyHeavyComponent&gt;</code> – JS-chunk loades kun ved første render.
            Tjek Network-fanen i DevTools!
          </p>
          <button class="btn btn-primary" style="margin-bottom:1rem;" @click="showLazy = !showLazy">
            {{ showLazy ? 'Unmount komponent' : '▶ Mount LazyHeavyComponent' }}
          </button>
          <!-- Prefiks "Lazy" aktiverer on-demand code splitting -->
          <LazyHeavyComponent v-if="showLazy" />
        </div>
        <CodeBlock
          label="Lazy prefix"
          :code='`<span class=&quot;cmt&quot;>// Nuxt splitter automatisk komponenter</span>
<span class=&quot;cmt&quot;>// med Lazy-prefix ud i egne chunks:</span>

<span class=&quot;cmt&quot;>// ❌ Altid med i bundle:</span>
<span class=&quot;tag&quot;>&lt;HeavyComponent /&gt;</span>

<span class=&quot;cmt&quot;>// ✅ Loades kun ved brug:</span>
<span class=&quot;tag&quot;>&lt;LazyHeavyComponent /&gt;</span>

<span class=&quot;cmt&quot;>// Med loading fallback:</span>
<span class=&quot;tag&quot;>&lt;LazyHeavyComponent&gt;</span>
  <span class=&quot;tag&quot;>&lt;template</span> <span class=&quot;attr&quot;>#fallback</span><span class=&quot;tag&quot;>&gt;</span>
    <span class=&quot;tag&quot;>&lt;div&gt;</span>Indlæser...<span class=&quot;tag&quot;>&lt;/div&gt;</span>
  <span class=&quot;tag&quot;>&lt;/template&gt;</span>
<span class=&quot;tag&quot;>&lt;/LazyHeavyComponent&gt;</span>`'
        />
      </div>
    </section>

    <!-- ClientOnly + DevOnly -->
    <section class="section">
      <h2 class="section-title">🖥️ &lt;ClientOnly&gt; og &lt;DevOnly&gt;</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">&lt;ClientOnly&gt;</div>
          <p class="card-desc" style="margin-bottom:.75rem;">
            Indhold renderes KUN i browseren – ikke under SSR.
            Perfekt til browser-specifikke API'er.
          </p>
          <ClientOnly>
            <div class="result-box">
              ✅ Dette vises kun i browseren<br>
              Window: {{ typeof window !== 'undefined' ? 'tilgængeligt' : 'N/A' }}<br>
              Screen: {{ typeof screen !== 'undefined' ? `${screen.width}×${screen.height}` : 'N/A' }}
            </div>
            <template #fallback>
              <div class="result-box" style="color:var(--color-text-dim);">
                SSR: Fallback vises her...
              </div>
            </template>
          </ClientOnly>
        </div>
        <div class="card">
          <div class="card-title">&lt;DevOnly&gt;</div>
          <p class="card-desc" style="margin-bottom:.75rem;">
            Vises kun i development-mode (<code>nuxt dev</code>).
            Fjernes automatisk fra production-build.
          </p>
          <DevOnly>
            <div class="result-box">
              🛠️ Du er i DEV-mode!<br>
              Dette indhold fjernes i production.
            </div>
          </DevOnly>
          <CodeBlock
            :code='`<span class=&quot;tag&quot;>&lt;DevOnly&gt;</span>
  &lt;DebugPanel /&gt;  <span class=&quot;cmt&quot;>&lt;!-- kun i dev --&gt;</span>
<span class=&quot;tag&quot;>&lt;/DevOnly&gt;</span>`'
          />
        </div>
      </div>
    </section>

    <!-- NuxtErrorBoundary -->
    <section class="section">
      <h2 class="section-title">🛡️ &lt;NuxtErrorBoundary&gt;</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Scoped fejlhåndtering</div>
          <p class="card-desc" style="margin-bottom:.75rem;">
            Fanger fejl i child-komponenter uden at crashe hele siden.
          </p>
          <NuxtErrorBoundary @error="(e) => { throwError = false }">
            <div v-if="throwError">
              <!-- Denne fejl fanges af NuxtErrorBoundary -->
              <ComponentThatDoesNotExist />
            </div>
            <div v-else class="result-box">✅ Ingen fejl</div>
            <template #error="{ error, clearError }">
              <div class="error-box">
                <strong>Fejl fanget:</strong> {{ error?.message ?? 'Komponent ikke fundet' }}
                <button class="btn btn-ghost" style="margin-top:.5rem;font-size:.8rem;" @click="clearError(); throwError = false">
                  Nulstil
                </button>
              </div>
            </template>
          </NuxtErrorBoundary>
          <button class="btn btn-danger" style="margin-top:.75rem;" @click="throwError = true">
            Kast fejl i child
          </button>
        </div>
        <CodeBlock
          label="NuxtErrorBoundary"
          :code='`<span class=&quot;tag&quot;>&lt;NuxtErrorBoundary</span> <span class=&quot;attr&quot;>@error</span>=<span class=&quot;str&quot;>&quot;logError&quot;</span><span class=&quot;tag&quot;>&gt;</span>
  <span class=&quot;cmt&quot;>&lt;!-- Normalt indhold --&gt;</span>
  <span class=&quot;tag&quot;>&lt;MaybeFailingComponent /&gt;</span>

  <span class=&quot;cmt&quot;>&lt;!-- Fallback ved fejl --&gt;</span>
  <span class=&quot;tag&quot;>&lt;template</span> <span class=&quot;attr&quot;>#error</span>=<span class=&quot;str&quot;>&quot;{ error, clearError }&quot;</span><span class=&quot;tag&quot;>&gt;</span>
    <span class=&quot;tag&quot;>&lt;p&gt;</span>{{ error.message }}<span class=&quot;tag&quot;>&lt;/p&gt;</span>
    <span class=&quot;tag&quot;>&lt;button</span> <span class=&quot;attr&quot;>@click</span>=<span class=&quot;str&quot;>&quot;clearError()&quot;</span><span class=&quot;tag&quot;>&gt;</span>Prøv igen<span class=&quot;tag&quot;>&lt;/button&gt;</span>
  <span class=&quot;tag&quot;>&lt;/template&gt;</span>
<span class=&quot;tag&quot;>&lt;/NuxtErrorBoundary&gt;</span>

<span class=&quot;cmt&quot;>// vs error.vue:</span>
<span class=&quot;cmt&quot;>// error.vue = hele siden crasher</span>
<span class=&quot;cmt&quot;>// NuxtErrorBoundary = kun denne sektion`'
        />
      </div>
    </section>

    <!-- definePageMeta keepAlive -->
    <section class="section">
      <h2 class="section-title">💾 keepAlive</h2>
      <div class="card">
        <div class="card-title">definePageMeta({ keepAlive: true })</div>
        <p class="card-desc">
          Denne side har <code>keepAlive: true</code> – Vue bevarer komponent-instansen i hukommelsen
          ved navigation. Formularer, scroll-position og lokal state bevares. Nyttigt til
          tunge sider som dashboards og editorer.
        </p>
        <CodeBlock
          style="margin-top:.75rem;"
          :code='`<span class=&quot;fn&quot;>definePageMeta</span>({
  keepAlive: <span class=&quot;kw&quot;>true</span>,
  <span class=&quot;cmt&quot;>// Eller med options:</span>
  keepAlive: { max: <span class=&quot;num&quot;>5</span> }  <span class=&quot;cmt&quot;>// max 5 cached instanser</span>
})`'
        />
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

.transition-box {
  background: rgba(0,220,130,0.1);
  border: 1px solid rgba(0,220,130,0.3);
  border-radius: var(--radius-sm);
  padding: 0.75rem 1rem;
  font-size: 0.88rem;
  color: var(--color-primary);
}
.transition-box.alt {
  background: rgba(56,189,248,0.1);
  border-color: rgba(56,189,248,0.3);
  color: var(--color-accent);
}

.tg-list { list-style: none; display: flex; flex-direction: column; gap: 0.3rem; }
.tg-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 0.4rem 0.75rem;
  font-size: 0.85rem;
}
.tg-remove {
  background: none; border: none;
  color: var(--color-error); cursor: pointer; font-size: 0.75rem;
}

.error-box {
  background: rgba(248,113,113,0.1);
  border: 1px solid rgba(248,113,113,0.3);
  border-radius: var(--radius-sm);
  padding: 0.75rem 1rem;
  font-size: 0.85rem;
  color: var(--color-error);
  display: flex;
  flex-direction: column;
}
</style>

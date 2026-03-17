<script setup lang="ts">
/**
 * Composables-siden demonstrerer:
 * - useState (via useCounter composable)
 * - useRoute, useRouter, useHead, useRuntimeConfig (Nuxt built-ins)
 * - computed, ref, watch (Vue 3 Composition API – auto-importeret)
 * - Custom composables fra composables/
 */
useHead({ title: 'Nuxt 3 Demo – Composables' })

// ── Custom composable fra composables/useCounter.ts ──────────────────────────
const { count, increment, decrement, reset } = useCounter()

// ── Custom composable fra composables/useFormatDate.ts ───────────────────────
const { format } = useFormatDate()
const now = ref(new Date())

// ── Vue 3 Composition API (auto-importeret af Nuxt) ──────────────────────────
const inputText = ref('')
const reversed  = computed(() => inputText.value.split('').reverse().join(''))
const charCount = computed(() => inputText.value.length)

// watch: Observer reaktiv state
const watchLog = ref<string[]>([])
watch(count, (newVal, oldVal) => {
  watchLog.value.unshift(`count: ${oldVal} → ${newVal}`)
  if (watchLog.value.length > 5) watchLog.value.pop()
})

// ── useRuntimeConfig ──────────────────────────────────────────────────────────
const config = useRuntimeConfig()
</script>

<template>
  <div>
    <h1 class="page-title">Composables</h1>
    <p class="page-subtitle">
      Nuxt 3 auto-importerer alt fra <code>composables/</code> og alle Vue/Nuxt built-in composables.
    </p>

    <!-- useState via useCounter -->
    <section class="section">
      <h2 class="section-title">🔁 useState – delt SSR-sikker state</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">useCounter() composable</div>
          <p class="card-desc" style="margin-bottom:1rem;">
            State deles på tværs af komponenter via <code>useState('counter')</code>.
            Naviger til en anden side og tilbage – tæller bevares!
          </p>
          <div class="counter-display">{{ count }}</div>
          <div class="counter-btns">
            <button class="btn btn-ghost" @click="decrement">−</button>
            <button class="btn btn-primary" @click="increment">+</button>
            <button class="btn btn-ghost" @click="reset">Reset</button>
          </div>
        </div>
        <CodeBlock
          label="composables/useCounter.ts"
          :code='`<span class=&quot;kw&quot;>export const</span> <span class=&quot;fn&quot;>useCounter</span> = () => {
  <span class=&quot;cmt&quot;>// useState deler state via nøgle</span>
  <span class=&quot;kw&quot;>const</span> count = <span class=&quot;fn&quot;>useState</span>&lt;<span class=&quot;num&quot;>number</span>&gt;(
    <span class=&quot;str&quot;>\'counter\'</span>, () => <span class=&quot;num&quot;>0</span>
  )
  <span class=&quot;kw&quot;>const</span> increment = () => count.value++
  <span class=&quot;kw&quot;>const</span> decrement = () => count.value--
  <span class=&quot;kw&quot;>const</span> reset = () => (count.value = <span class=&quot;num&quot;>0</span>)
  <span class=&quot;kw&quot;>return</span> { count, increment, decrement, reset }
}`'
        />
      </div>

      <!-- watch log -->
      <div style="margin-top:1rem;">
        <div class="code-label">watch(count, ...) log</div>
        <div class="code-block">
          <div v-if="watchLog.length === 0" style="color:var(--color-text-dim)">Klik + eller − for at se watch()-kald</div>
          <div v-for="(entry, i) in watchLog" :key="i" :style="{ opacity: 1 - i * 0.15 }">{{ entry }}</div>
        </div>
      </div>
    </section>

    <!-- Computed + ref -->
    <section class="section">
      <h2 class="section-title">⚙️ ref() + computed()</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Live computed-eksempel</div>
          <input
            v-model="inputText"
            class="demo-input"
            placeholder="Skriv noget her..."
            maxlength="80"
          />
          <div class="computed-rows">
            <div class="computed-row">
              <span class="ckey">inputText.value</span>
              <span class="cval">{{ inputText || '(tom)' }}</span>
            </div>
            <div class="computed-row">
              <span class="ckey">reversed</span>
              <span class="cval">{{ reversed || '(tom)' }}</span>
            </div>
            <div class="computed-row">
              <span class="ckey">charCount</span>
              <span class="cval">{{ charCount }}</span>
            </div>
          </div>
        </div>
        <CodeBlock
          label="Composition API (auto-import)"
          :code='`<span class=&quot;kw&quot;>const</span> inputText = <span class=&quot;fn&quot;>ref</span>(<span class=&quot;str&quot;>\'\'</span>)

<span class=&quot;kw&quot;>const</span> reversed = <span class=&quot;fn&quot;>computed</span>(() =>
  inputText.value.split(<span class=&quot;str&quot;>\'\'</span>).reverse().join(<span class=&quot;str&quot;>\'\'</span>)
)

<span class=&quot;fn&quot;>watch</span>(count, (newVal, oldVal) => {
  <span class=&quot;cmt&quot;>// Kører når count ændres</span>
  console.log(newVal, oldVal)
})`'
        />
      </div>
    </section>

    <!-- Nuxt built-in composables -->
    <section class="section">
      <h2 class="section-title">🛠️ Nuxt Built-in Composables</h2>
      <div class="grid grid-3">
        <div class="card">
          <div class="card-title">useRuntimeConfig()</div>
          <div class="result-box" style="font-size:.78rem;">
            appName: {{ config.public.appName }}<br>
            version: {{ config.public.version }}
          </div>
        </div>
        <div class="card">
          <div class="card-title">useFormatDate()</div>
          <div class="result-box" style="font-size:.78rem;">
            {{ format(now) }}
          </div>
          <p class="card-desc" style="margin-top:.5rem;">Custom composable fra composables/useFormatDate.ts</p>
        </div>
        <div class="card">
          <div class="card-title">Andre built-ins</div>
          <ul class="mini-list">
            <li>useRoute() / useRouter()</li>
            <li>useHead() / useSeoMeta()</li>
            <li>useCookie()</li>
            <li>useNuxtApp()</li>
            <li>useError()</li>
            <li>navigateTo()</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Auto-import forklaring -->
    <section class="section">
      <h2 class="section-title">✨ Auto-import</h2>
      <div class="grid grid-2">
        <CodeBlock
          label="Uden auto-import (klassisk Vue)"
          :code='`<span class=&quot;cmt&quot;>// Manuelt import krævet:</span>
<span class=&quot;kw&quot;>import</span> { ref, computed, watch } <span class=&quot;kw&quot;>from</span> <span class=&quot;str&quot;>\'vue\'</span>
<span class=&quot;kw&quot;>import</span> { useRoute } <span class=&quot;kw&quot;>from</span> <span class=&quot;str&quot;>\'vue-router\'</span>
<span class=&quot;kw&quot;>import</span> { useCounter } <span class=&quot;kw&quot;>from</span> <span class=&quot;str&quot;>\'~/composables/useCounter\'</span>`'
        />
        <CodeBlock
          label="Med Nuxt 3 auto-import"
          :code='`<span class=&quot;cmt&quot;>// Ingen imports nødvendige!</span>
<span class=&quot;kw&quot;>const</span> { count } = <span class=&quot;fn&quot;>useCounter</span>()  <span class=&quot;cmt&quot;>// auto</span>
<span class=&quot;kw&quot;>const</span> route = <span class=&quot;fn&quot;>useRoute</span>()          <span class=&quot;cmt&quot;>// auto</span>
<span class=&quot;kw&quot;>const</span> x = <span class=&quot;fn&quot;>ref</span>(<span class=&quot;num&quot;>0</span>)                  <span class=&quot;cmt&quot;>// auto</span>
<span class=&quot;kw&quot;>const</span> y = <span class=&quot;fn&quot;>computed</span>(() => x.value * <span class=&quot;num&quot;>2</span>) <span class=&quot;cmt&quot;>// auto</span>`'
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

.counter-display {
  font-size: 4rem;
  font-weight: 800;
  color: var(--color-primary);
  text-align: center;
  padding: 1rem 0;
  font-family: var(--font-mono);
}

.counter-btns {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}

.demo-input {
  width: 100%;
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 0.6rem 0.9rem;
  color: var(--color-text);
  font-size: 0.9rem;
  margin-bottom: 0.75rem;
  outline: none;
  transition: border-color 0.15s;
}
.demo-input:focus { border-color: var(--color-primary); }

.computed-rows { display: flex; flex-direction: column; gap: 0.4rem; }
.computed-row {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  font-size: 0.85rem;
  padding: 0.3rem 0;
  border-bottom: 1px solid var(--color-border);
}
.ckey { color: var(--color-accent); font-family: var(--font-mono); min-width: 110px; font-size: 0.78rem; }
.cval { color: var(--color-primary); word-break: break-all; }

.mini-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.82rem;
  color: var(--color-text-muted);
  font-family: var(--font-mono);
}
</style>

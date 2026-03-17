<script setup lang="ts">
/**
 * Data Fetching-siden demonstrerer:
 * - useFetch()       – SSR + client, auto-cache
 * - useAsyncData()   – fleksibel fetching med custom key
 * - $fetch()         – manuel fetching (ingen SSR-cache)
 * - Lazy loading
 * - Error handling
 * - refresh()
 */
useHead({ title: 'Nuxt 3 Demo – Data Fetching' })

// ── useFetch: SSR-renderet, caches med URL som nøgle ────────────────────────
const {
  data: timeData,
  status: timeStatus,
  refresh: refreshTime,
} = await useFetch('/api/time')

// ── useAsyncData: Custom key + custom fetch-funktion ─────────────────────────
const {
  data: posts,
  status: postsStatus,
  refresh: refreshPosts,
} = await useAsyncData('all-posts', () => $fetch('/api/posts'))

// ── Lazy useFetch: Blokerer ikke rendering ────────────────────────────────────
const { data: lazyData, status: lazyStatus } = useLazyFetch('/api/features')

// ── Manuel $fetch via client-side knap ───────────────────────────────────────
const manualResult = ref<null | object>(null)
const manualLoading = ref(false)

const fetchManually = async () => {
  manualLoading.value = true
  try {
    manualResult.value = await $fetch('/api/time')
  } finally {
    manualLoading.value = false
  }
}
</script>

<template>
  <div>
    <h1 class="page-title">Data Fetching</h1>
    <p class="page-subtitle">
      Nuxt 3 har tre metoder til datafetching – alle SSR-kompatible og med automatisk deduplicering.
    </p>

    <!-- useFetch -->
    <section class="section">
      <h2 class="section-title">📡 useFetch() – den primære metode</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">
            /api/time
            <span :class="`badge badge-${timeStatus === 'success' ? 'green' : 'orange'}`">{{ timeStatus }}</span>
          </div>
          <div v-if="timeData" class="result-box" style="font-size:.82rem;">
            <div><span class="k">serverTime:</span> {{ timeData.serverTime }}</div>
            <div><span class="k">timezone:</span>   {{ timeData.timezone }}</div>
            <div><span class="k">message:</span>    {{ timeData.message }}</div>
          </div>
          <button class="btn btn-ghost" style="margin-top:.75rem;" @click="refreshTime()">
            ↻ Refresh (ny server-tid)
          </button>
        </div>
        <CodeBlock
          label="useFetch – grundform"
          :code='`<span class=&quot;cmt&quot;>// SSR: henter data på server OG client</span>
<span class=&quot;kw&quot;>const</span> {
  data,          <span class=&quot;cmt&quot;>// Ref&lt;T&gt;</span>
  status,        <span class=&quot;cmt&quot;>// \'idle\' | \'pending\' | \'success\' | \'error\'</span>
  error,         <span class=&quot;cmt&quot;>// Ref&lt;Error | null&gt;</span>
  refresh,       <span class=&quot;cmt&quot;>// () => Promise&lt;void&gt;</span>
} = <span class=&quot;kw&quot;>await</span> <span class=&quot;fn&quot;>useFetch</span>(<span class=&quot;str&quot;>\'/api/time\'</span>)`'
        />
      </div>
    </section>

    <!-- useAsyncData -->
    <section class="section">
      <h2 class="section-title">🔄 useAsyncData() – med custom key</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">
            /api/posts
            <span :class="`badge badge-${postsStatus === 'success' ? 'green' : 'orange'}`">{{ postsStatus }}</span>
          </div>
          <div v-if="posts" class="posts-list">
            <div v-for="post in posts.posts" :key="post.id" class="post-row">
              <span class="post-id">#{{ post.id }}</span>
              <span class="post-title">{{ post.title }}</span>
              <span class="post-views">{{ post.views }} visninger</span>
            </div>
          </div>
          <button class="btn btn-ghost" style="margin-top:.75rem;" @click="refreshPosts()">↻ Refresh</button>
        </div>
        <CodeBlock
          label="useAsyncData"
          :code='`<span class=&quot;cmt&quot;>// Nøgle bruges til cache + deduplicering</span>
<span class=&quot;kw&quot;>const</span> { data: posts } =
  <span class=&quot;kw&quot;>await</span> <span class=&quot;fn&quot;>useAsyncData</span>(
    <span class=&quot;str&quot;>\'all-posts\'</span>,         <span class=&quot;cmt&quot;>// cache-nøgle</span>
    () => <span class=&quot;fn&quot;>$fetch</span>(<span class=&quot;str&quot;>\'/api/posts\'</span>)
  )

<span class=&quot;cmt&quot;>// Forskel fra useFetch:</span>
<span class=&quot;cmt&quot;>// - Custom fetch-funktion</span>
<span class=&quot;cmt&quot;>// - Kan kombinere flere kald</span>
<span class=&quot;cmt&quot;>// - Mere kontrol over transform</span>`'
        />
      </div>
    </section>

    <!-- Lazy fetch -->
    <section class="section">
      <h2 class="section-title">⚡ useLazyFetch() – non-blocking SSR</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">
            Lazy /api/features
            <span :class="`badge badge-${lazyStatus === 'success' ? 'green' : lazyStatus === 'pending' ? 'orange' : 'blue'}`">
              {{ lazyStatus }}
            </span>
          </div>
          <div v-if="lazyStatus === 'pending'" class="loading-dots">
            <span></span><span></span><span></span>
          </div>
          <div v-else-if="lazyData" class="result-box" style="font-size:.8rem;">
            {{ lazyData.features?.length }} kategorier hentet ✓
          </div>
          <p class="card-desc" style="margin-top:.5rem;">
            Siden loader uden at vente – data vises når det ankommer.
          </p>
        </div>
        <CodeBlock
          label="useLazyFetch"
          :code='`<span class=&quot;cmt&quot;>// INGEN await = blokerer ikke SSR</span>
<span class=&quot;kw&quot;>const</span> { data, status } =
  <span class=&quot;fn&quot;>useLazyFetch</span>(<span class=&quot;str&quot;>\'/api/features\'</span>)

<span class=&quot;cmt&quot;>// Template håndterer pending-state:</span>
<span class=&quot;tag&quot;>&lt;div</span> <span class=&quot;attr&quot;>v-if</span>=<span class=&quot;str&quot;>&quot;status === \'pending\'&quot;</span><span class=&quot;tag&quot;>&gt;</span>
  Indlæser...
<span class=&quot;tag&quot;>&lt;/div&gt;</span>
<span class=&quot;tag&quot;>&lt;div</span> <span class=&quot;attr&quot;>v-else</span><span class=&quot;tag&quot;>&gt;</span>{{ data }}<span class=&quot;tag&quot;>&lt;/div&gt;</span>`'
        />
      </div>
    </section>

    <!-- Manuel $fetch -->
    <section class="section">
      <h2 class="section-title">🖱️ $fetch() – client-side on-demand</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Manuel fetch ved klik</div>
          <button
            class="btn btn-primary"
            :disabled="manualLoading"
            @click="fetchManually"
          >
            {{ manualLoading ? 'Henter...' : 'Fetch /api/time nu' }}
          </button>
          <div v-if="manualResult" class="result-box" style="margin-top:.75rem;font-size:.8rem;">
            <pre>{{ JSON.stringify(manualResult, null, 2) }}</pre>
          </div>
        </div>
        <CodeBlock
          label="$fetch – event-handler"
          :code='`<span class=&quot;cmt&quot;>// $fetch er Nuxt\'s ofetch-wrapper</span>
<span class=&quot;cmt&quot;>// Ingen SSR-cache – kører kun ved kald</span>
<span class=&quot;kw&quot;>const</span> fetchManually = <span class=&quot;kw&quot;>async</span> () => {
  <span class=&quot;kw&quot;>const</span> data = <span class=&quot;kw&quot;>await</span> <span class=&quot;fn&quot;>$fetch</span>(<span class=&quot;str&quot;>\'/api/time\'</span>)
  <span class=&quot;cmt&quot;>// Brug POST:</span>
  <span class=&quot;kw&quot;>await</span> <span class=&quot;fn&quot;>$fetch</span>(<span class=&quot;str&quot;>\'/api/counter\'</span>, {
    method: <span class=&quot;str&quot;>\'POST\'</span>,
    body: { action: <span class=&quot;str&quot;>\'increment\'</span> }
  })
}`'
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.k { color: var(--color-accent); margin-right: 0.3rem; }

.posts-list { display: flex; flex-direction: column; gap: 0.4rem; }
.post-row {
  display: grid;
  grid-template-columns: 2rem 1fr auto;
  gap: 0.5rem;
  align-items: center;
  padding: 0.4rem 0;
  border-bottom: 1px solid var(--color-border);
  font-size: 0.83rem;
}
.post-id { color: var(--color-text-dim); font-family: var(--font-mono); }
.post-title { color: var(--color-text); }
.post-views { color: var(--color-text-muted); font-size: 0.75rem; white-space: nowrap; }

.loading-dots { display: flex; gap: 0.4rem; padding: 0.5rem 0; }
.loading-dots span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-primary);
  animation: bounce 0.8s infinite alternate;
}
.loading-dots span:nth-child(2) { animation-delay: 0.2s; }
.loading-dots span:nth-child(3) { animation-delay: 0.4s; }
@keyframes bounce { from { opacity: 0.3; transform: translateY(0); } to { opacity: 1; transform: translateY(-6px); } }
</style>

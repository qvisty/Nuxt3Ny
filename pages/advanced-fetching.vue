<script setup lang="ts">
/**
 * Advanced Fetching demonstrerer:
 * - useFetch options: transform, pick, watch, lazy, server, key
 * - clearNuxtData() / refreshNuxtData()
 * - callOnce() – kør kun én gang per app-livscyklus
 * - $fetch.create() – custom fetcher med baseURL og interceptors
 * - AbortController / signal
 * - useAsyncData med dependencies
 */
useHead({ title: 'Nuxt 3 Demo – Advanced Fetching' })

// ── transform: Transformer data på server-siden ───────────────────────────────
const { data: transformedPosts } = await useFetch('/api/posts', {
  key: 'posts-transformed',
  // transform: kørsel server-side, reducerer payload til client
  transform: (res) => res.posts.map((p: any) => ({
    id:    p.id,
    title: p.title,
    // Tilføj beregnet felt
    slug:  p.title.toLowerCase().replace(/\s+/g, '-'),
  })),
})

// ── pick: Vælg kun specifikke felter fra response ────────────────────────────
const { data: pickedData } = await useFetch('/api/time', {
  key: 'time-picked',
  pick: ['serverTime', 'timezone'], // Kun disse felter sendes til client
})

// ── watch: Refetch automatisk ved reaktiv ændring ────────────────────────────
const postId   = ref(1)
const { data: watchedPost, status: watchedStatus } = await useFetch(
  () => `/api/posts/${postId.value}`, // Reaktiv URL
  {
    key: () => `post-${postId.value}`, // Reaktiv key
    watch: [postId],                   // Eksplicit watch
  },
)

// ── callOnce(): Kør kun én gang (server eller client, ikke begge) ─────────────
const initLog = ref<string[]>([])
await callOnce('app-init', async () => {
  // Dette kører KUN én gang – ikke gentagent under hydration
  initLog.value.push(`Init kørte: ${new Date().toISOString()}`)
})

// ── $fetch.create(): Custom fetcher med interceptors ──────────────────────────
const apiFetch = $fetch.create({
  baseURL: '/api',
  // Request interceptor
  onRequest({ options }) {
    options.headers = {
      ...options.headers,
      'x-demo-header': 'nuxt3-demo',
    }
  },
  // Response interceptor
  onResponse({ response }) {
    console.log('[apiFetch] Status:', response.status)
  },
  // Fejl-interceptor
  onResponseError({ response }) {
    console.warn('[apiFetch] Fejl:', response.status)
  },
})

const customFetchResult = ref<object | null>(null)
const fetchWithCustom = async () => {
  customFetchResult.value = await apiFetch('/time')
}

// ── AbortController: Annuller in-flight request ──────────────────────────────
const abortController = ref<AbortController | null>(null)
const abortResult     = ref<string>('')

const fetchWithAbort = async () => {
  abortController.value = new AbortController()
  abortResult.value = 'Fetcher...'
  try {
    const data = await $fetch('/api/features', {
      signal: abortController.value.signal,
    })
    abortResult.value = `✅ Hentet: ${(data as any).features?.length} kategorier`
  } catch (e: any) {
    if (e.name === 'AbortError') {
      abortResult.value = '⛔ Request annulleret!'
    }
  }
}

const abort = () => {
  abortController.value?.abort()
}

// ── clearNuxtData / refreshNuxtData ──────────────────────────────────────────
const clearAndRefresh = async () => {
  clearNuxtData('posts-transformed')
  await refreshNuxtData('posts-transformed')
}
</script>

<template>
  <div>
    <h1 class="page-title">Advanced Fetching</h1>
    <p class="page-subtitle">
      useFetch options: transform, pick, watch, key. callOnce(), $fetch.create(), AbortController.
    </p>

    <!-- transform + pick -->
    <section class="section">
      <h2 class="section-title">🔄 transform() og pick[]</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">transform – server-side mapping</div>
          <p class="card-desc" style="margin-bottom:.75rem;">
            Data transformeres på serveren – kun det transformerede sendes til client.
          </p>
          <div class="result-box" style="font-size:.78rem;">
            <div v-for="p in transformedPosts" :key="p.id">
              {{ p.id }}: {{ p.title }} → <span style="color:var(--color-accent)">{{ p.slug }}</span>
            </div>
          </div>
          <button class="btn btn-ghost" style="margin-top:.75rem;" @click="clearAndRefresh">
            ↻ clearNuxtData + refreshNuxtData
          </button>
        </div>
        <CodeBlock
          label="transform + pick"
          :code='`<span class=&quot;cmt&quot;>// transform: kørsel på server</span>
<span class=&quot;kw&quot;>const</span> { data } = <span class=&quot;kw&quot;>await</span> <span class=&quot;fn&quot;>useFetch</span>(<span class=&quot;str&quot;>\'/api/posts\'</span>, {
  key: <span class=&quot;str&quot;>\'posts-tx\'</span>,
  transform: (res) =>
    res.posts.<span class=&quot;fn&quot;>map</span>(p => ({
      id:   p.id,
      slug: p.title.<span class=&quot;fn&quot;>toLowerCase</span>().<span class=&quot;fn&quot;>replace</span>(<span class=&quot;str&quot;>/\s+/g</span>, <span class=&quot;str&quot;>\'-\'</span>),
    })),
})

<span class=&quot;cmt&quot;>// pick: Kun disse nøgler sendes til client</span>
<span class=&quot;kw&quot;>const</span> { data: time } = <span class=&quot;kw&quot;>await</span> <span class=&quot;fn&quot;>useFetch</span>(<span class=&quot;str&quot;>\'/api/time\'</span>, {
  pick: [<span class=&quot;str&quot;>\'serverTime\'</span>, <span class=&quot;str&quot;>\'timezone\'</span>],
})`'
        />
      </div>
      <div class="card" style="margin-top:1rem;">
        <div class="card-title">pick – kun serverTime + timezone</div>
        <div class="result-box" style="font-size:.82rem;">
          serverTime: {{ pickedData?.serverTime }}<br>
          timezone:   {{ pickedData?.timezone }}
        </div>
      </div>
    </section>

    <!-- watch -->
    <section class="section">
      <h2 class="section-title">👁️ watch[] – reaktiv refetch</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">
            Auto-refetch ved postId-ændring
            <span :class="`badge badge-${watchedStatus === 'success' ? 'green' : 'orange'}`">{{ watchedStatus }}</span>
          </div>
          <div class="id-picker">
            <button v-for="n in 4" :key="n" :class="`btn btn-${postId === n ? 'primary' : 'ghost'}`" @click="postId = n">
              #{{ n }}
            </button>
          </div>
          <div v-if="watchedPost" class="result-box" style="margin-top:.75rem;font-size:.78rem;">
            <div>id: {{ watchedPost.post.id }}</div>
            <div>title: {{ watchedPost.post.title }}</div>
            <div>author: {{ watchedPost.post.author }}</div>
          </div>
        </div>
        <CodeBlock
          label="watch[] + reaktiv URL"
          :code='`<span class=&quot;kw&quot;>const</span> postId = <span class=&quot;fn&quot;>ref</span>(<span class=&quot;num&quot;>1</span>)

<span class=&quot;kw&quot;>const</span> { data } = <span class=&quot;kw&quot;>await</span> <span class=&quot;fn&quot;>useFetch</span>(
  <span class=&quot;cmt&quot;>// Reaktiv URL-factory:</span>
  () => \`/api/posts/\${postId.value}\`,
  {
    <span class=&quot;cmt&quot;>// Reaktiv cache-nøgle:</span>
    key: () => \`post-\${postId.value}\`,
    <span class=&quot;cmt&quot;>// Eksplicit watch-dep:</span>
    watch: [postId],
    <span class=&quot;cmt&quot;>// Andre options:</span>
    server: <span class=&quot;kw&quot;>true</span>,  <span class=&quot;cmt&quot;>// SSR (default)</span>
    lazy:   <span class=&quot;kw&quot;>false</span>, <span class=&quot;cmt&quot;>// bloker SSR (default)</span>
  }
)`'
        />
      </div>
    </section>

    <!-- callOnce -->
    <section class="section">
      <h2 class="section-title">☝️ callOnce() – kør én gang</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Kørte kun én gang (ikke ved hydration)</div>
          <div class="result-box" style="font-size:.82rem;">
            <div v-for="log in initLog" :key="log">{{ log }}</div>
            <div v-if="!initLog.length" style="color:var(--color-text-dim)">Ingen log endnu</div>
          </div>
        </div>
        <CodeBlock
          label="callOnce()"
          :code='`<span class=&quot;cmt&quot;>// Kører KUN én gang – enten på server ELLER client</span>
<span class=&quot;cmt&quot;>// Ikke begge (undgår dobbelt-kald ved SSR-hydration)</span>
<span class=&quot;kw&quot;>await</span> <span class=&quot;fn&quot;>callOnce</span>(<span class=&quot;str&quot;>\'app-init\'</span>, <span class=&quot;kw&quot;>async</span> () => {
  <span class=&quot;kw&quot;>await</span> store.<span class=&quot;fn&quot;>fetchInitialData</span>()
  console.<span class=&quot;fn&quot;>log</span>(<span class=&quot;str&quot;>\'Kørte én gang\'</span>)
})

<span class=&quot;cmt&quot;>// Nøglen er vigtig – identificerer kaldet</span>
<span class=&quot;cmt&quot;>// Kan bruges uden nøgle (auto-genereret)</span>`'
        />
      </div>
    </section>

    <!-- $fetch.create + AbortController -->
    <section class="section">
      <h2 class="section-title">🔧 $fetch.create() og AbortController</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Custom fetcher med interceptors</div>
          <button class="btn btn-primary" @click="fetchWithCustom">Fetch med apiFetch</button>
          <div v-if="customFetchResult" class="result-box" style="margin-top:.75rem;font-size:.78rem;">
            <pre>{{ JSON.stringify(customFetchResult, null, 2) }}</pre>
          </div>
        </div>
        <div class="card">
          <div class="card-title">AbortController – annuller request</div>
          <div style="display:flex;gap:.5rem;margin-bottom:.75rem;">
            <button class="btn btn-primary" @click="fetchWithAbort">Start fetch</button>
            <button class="btn btn-danger" @click="abort">⛔ Abort</button>
          </div>
          <div class="result-box">{{ abortResult || 'Klik Start fetch...' }}</div>
        </div>
      </div>
      <CodeBlock
        style="margin-top:1rem;"
        label="$fetch.create() + signal"
        :code='`<span class=&quot;cmt&quot;>// Custom fetcher-instans</span>
<span class=&quot;kw&quot;>const</span> apiFetch = $fetch.<span class=&quot;fn&quot;>create</span>({
  baseURL: <span class=&quot;str&quot;>\'/api\'</span>,
  <span class=&quot;fn&quot;>onRequest</span>({ options }) {
    options.headers = { ...options.headers, <span class=&quot;str&quot;>\'x-token\'</span>: token }
  },
  <span class=&quot;fn&quot;>onResponseError</span>({ response }) {
    <span class=&quot;kw&quot;>if</span> (response.status === <span class=&quot;num&quot;>401</span>) navigateTo(<span class=&quot;str&quot;>\'/login\'</span>)
  },
})

<span class=&quot;cmt&quot;>// AbortController</span>
<span class=&quot;kw&quot;>const</span> ac = <span class=&quot;kw&quot;>new</span> AbortController()
<span class=&quot;kw&quot;>const</span> data = <span class=&quot;kw&quot;>await</span> <span class=&quot;fn&quot;>$fetch</span>(<span class=&quot;str&quot;>\'/api/features\'</span>, { signal: ac.signal })
ac.<span class=&quot;fn&quot;>abort</span>()  <span class=&quot;cmt&quot;>// Annuller!</span>`'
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
.id-picker { display: flex; gap: .5rem; flex-wrap: wrap; margin-bottom: .75rem; }
</style>

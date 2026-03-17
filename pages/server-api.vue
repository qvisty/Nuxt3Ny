<script setup lang="ts">
/**
 * Server API-siden demonstrerer:
 * - server/api/ routes (Nitro)
 * - Metodebinding via filnavn (.get.ts, .post.ts)
 * - Dynamiske ruter ([id].get.ts)
 * - readBody, createError, getRouterParam
 * - Server middleware
 * - Server utils
 */
useHead({ title: 'Nuxt 3 Demo – Server API' })

const { data: features } = await useFetch('/api/features')

// Server-counter via POST
const counterResult = ref<{ current: number; action: string } | null>(null)
const counterLoading = ref(false)

const callCounter = async (action: 'increment' | 'decrement' | 'reset') => {
  counterLoading.value = true
  try {
    counterResult.value = await $fetch('/api/counter', {
      method: 'POST',
      body: { action },
    })
  } finally {
    counterLoading.value = false
  }
}

// Dynamisk post fetch
const selectedPost = ref<object | null>(null)
const postLoading = ref(false)
const postId = ref(1)

const fetchPost = async () => {
  postLoading.value = true
  try {
    selectedPost.value = await $fetch(`/api/posts/${postId.value}`)
  } catch (e: any) {
    selectedPost.value = { error: e.data?.message ?? e.message }
  } finally {
    postLoading.value = false
  }
}

const apiEndpoints = [
  { method: 'GET',  path: '/api/features',    file: 'server/api/features.get.ts',   desc: 'Returnerer alle Nuxt 3 features' },
  { method: 'GET',  path: '/api/time',         file: 'server/api/time.get.ts',        desc: 'Server-tid og user-agent' },
  { method: 'POST', path: '/api/counter',      file: 'server/api/counter.post.ts',    desc: 'In-memory counter med readBody()' },
  { method: 'GET',  path: '/api/posts',        file: 'server/api/posts/index.get.ts', desc: 'Liste af posts' },
  { method: 'GET',  path: '/api/posts/:id',    file: 'server/api/posts/[id].get.ts',  desc: 'Enkelt post med getRouterParam()' },
]
</script>

<template>
  <div>
    <h1 class="page-title">Server API (Nitro)</h1>
    <p class="page-subtitle">
      <code>server/api/</code>-filer bliver automatisk til API-endpoints. Filnavnet bestemmer URL og HTTP-metode.
    </p>

    <!-- API-oversigt -->
    <section class="section">
      <h2 class="section-title">📋 API Endpoints i denne app</h2>
      <div class="endpoints-table">
        <div class="ep-header">
          <span>Metode</span><span>URL</span><span>Fil</span><span>Beskrivelse</span>
        </div>
        <div v-for="ep in apiEndpoints" :key="ep.path" class="ep-row">
          <span :class="`method method-${ep.method.toLowerCase()}`">{{ ep.method }}</span>
          <code class="ep-path">{{ ep.path }}</code>
          <code class="ep-file">{{ ep.file }}</code>
          <span class="ep-desc">{{ ep.desc }}</span>
        </div>
      </div>
    </section>

    <!-- Navngivningskonvention -->
    <section class="section">
      <h2 class="section-title">📁 Filnavngivning → Rute + Metode</h2>
      <div class="grid grid-2">
        <CodeBlock
          label="server/api/ struktur"
          :code='`server/api/
├── <span class=&quot;fn&quot;>features.get.ts</span>    → GET  /api/features
├── <span class=&quot;fn&quot;>time.get.ts</span>        → GET  /api/time
├── <span class=&quot;fn&quot;>counter.post.ts</span>    → POST /api/counter
└── posts/
    ├── <span class=&quot;fn&quot;>index.get.ts</span>   → GET  /api/posts
    └── <span class=&quot;fn&quot;>[id].get.ts</span>    → GET  /api/posts/:id`'
        />
        <CodeBlock
          label="server/api/counter.post.ts"
          :code='`<span class=&quot;kw&quot;>export default</span> <span class=&quot;fn&quot;>defineEventHandler</span>(<span class=&quot;kw&quot;>async</span> (event) => {
  <span class=&quot;cmt&quot;>// readBody() parser request body</span>
  <span class=&quot;kw&quot;>const</span> body = <span class=&quot;kw&quot;>await</span> <span class=&quot;fn&quot;>readBody</span>(event)

  <span class=&quot;kw&quot;>if</span> (!body?.action) {
    <span class=&quot;kw&quot;>throw</span> <span class=&quot;fn&quot;>createError</span>({
      statusCode: <span class=&quot;num&quot;>400</span>,
      statusMessage: <span class=&quot;str&quot;>\'action er påkrævet\'</span>
    })
  }
  <span class=&quot;kw&quot;>return</span> { current: <span class=&quot;num&quot;>42</span> }
})`'
        />
      </div>
    </section>

    <!-- Live counter via POST -->
    <section class="section">
      <h2 class="section-title">🔢 Live: POST /api/counter</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Server-side counter</div>
          <p class="card-desc" style="margin-bottom:1rem;">
            Denne counter lever på <strong>serveren</strong> – ikke i browseren.
            Åbn en ny fane og se at state deles!
          </p>
          <div class="srv-counter">
            {{ counterResult ? counterResult.current : '?' }}
          </div>
          <div class="counter-btns">
            <button class="btn btn-ghost" :disabled="counterLoading" @click="callCounter('decrement')">−</button>
            <button class="btn btn-primary" :disabled="counterLoading" @click="callCounter('increment')">+</button>
            <button class="btn btn-ghost" :disabled="counterLoading" @click="callCounter('reset')">Reset</button>
          </div>
          <div v-if="counterResult" class="result-box" style="margin-top:.75rem;font-size:.78rem;">
            action: {{ counterResult.action }} · previous→current
          </div>
        </div>
        <CodeBlock
          label="Client kald"
          :code='`<span class=&quot;kw&quot;>await</span> <span class=&quot;fn&quot;>$fetch</span>(<span class=&quot;str&quot;>\'/api/counter\'</span>, {
  method: <span class=&quot;str&quot;>\'POST\'</span>,
  body: { action: <span class=&quot;str&quot;>\'increment\'</span> }
})`'
        />
      </div>
    </section>

    <!-- Dynamisk route -->
    <section class="section">
      <h2 class="section-title">🔑 Dynamisk rute: GET /api/posts/:id</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Hent specifik post</div>
          <div class="id-picker">
            <button
              v-for="n in 5"
              :key="n"
              class="btn btn-ghost"
              :class="{ 'btn-primary': postId === n }"
              @click="postId = n; fetchPost()"
            >
              #{{ n }}
            </button>
          </div>
          <div v-if="postLoading" style="color:var(--color-text-muted);padding:.5rem 0;">Henter...</div>
          <div v-else-if="selectedPost" class="result-box" style="margin-top:.75rem;font-size:.78rem;">
            <pre>{{ JSON.stringify(selectedPost, null, 2) }}</pre>
          </div>
        </div>
        <CodeBlock
          label="server/api/posts/[id].get.ts"
          :code='`<span class=&quot;kw&quot;>export default</span> <span class=&quot;fn&quot;>defineEventHandler</span>((event) => {
  <span class=&quot;cmt&quot;>// getRouterParam: hent :id fra URL</span>
  <span class=&quot;kw&quot;>const</span> id = <span class=&quot;fn&quot;>getRouterParam</span>(event, <span class=&quot;str&quot;>\'id\'</span>)

  <span class=&quot;kw&quot;>if</span> (!posts[id]) {
    <span class=&quot;kw&quot;>throw</span> <span class=&quot;fn&quot;>createError</span>({
      statusCode: <span class=&quot;num&quot;>404</span>,
      statusMessage: <span class=&quot;str&quot;>\`Post \${id} ikke fundet\`</span>
    })
  }
  <span class=&quot;kw&quot;>return</span> { post: posts[id] }
})`'
        />
      </div>
    </section>

    <!-- Middleware -->
    <section class="section">
      <h2 class="section-title">🛡️ Server Middleware</h2>
      <div class="grid grid-2">
        <CodeBlock
          label="server/middleware/logger.ts"
          :code='`<span class=&quot;cmt&quot;>// Kører på ALLE requests</span>
<span class=&quot;kw&quot;>export default</span> <span class=&quot;fn&quot;>defineEventHandler</span>((event) => {
  <span class=&quot;kw&quot;>const</span> start = Date.now()
  event.node.res.<span class=&quot;fn&quot;>on</span>(<span class=&quot;str&quot;>\'finish\'</span>, () => {
    <span class=&quot;kw&quot;>const</span> ms = Date.now() - start
    console.<span class=&quot;fn&quot;>log</span>(
      \`\${event.method} \${url.pathname} \${ms}ms\`
    )
  })
})`'
        />
        <CodeBlock
          label="server/utils/formatResponse.ts"
          :code='`<span class=&quot;cmt&quot;>// server/utils/ auto-importeres i server-kode</span>
<span class=&quot;kw&quot;>export const</span> <span class=&quot;fn&quot;>formatResponse</span> = (data, meta) => ({
  data,
  meta: {
    timestamp: <span class=&quot;kw&quot;>new</span> Date().<span class=&quot;fn&quot;>toISOString</span>(),
    ...meta,
  }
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

.endpoints-table { border: 1px solid var(--color-border); border-radius: var(--radius); overflow: hidden; }
.ep-header, .ep-row {
  display: grid;
  grid-template-columns: 70px 1fr 1.4fr 1.5fr;
  gap: 0.75rem;
  padding: 0.65rem 1rem;
  align-items: center;
  font-size: 0.82rem;
}
.ep-header {
  background: var(--color-surface-2);
  font-weight: 700;
  color: var(--color-text-muted);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.ep-row { border-top: 1px solid var(--color-border); }
.ep-row:hover { background: var(--color-surface); }

.method {
  font-weight: 700;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 0.15rem 0.5rem;
  border-radius: 4px;
  text-align: center;
}
.method-get  { background: rgba(74,222,128,0.15); color: #4ade80; }
.method-post { background: rgba(251,146,60,0.15); color: var(--color-warning); }

.ep-path { color: var(--color-accent); background: none; }
.ep-file { color: var(--color-text-dim); background: none; }
.ep-desc { color: var(--color-text-muted); }

.srv-counter {
  font-size: 4rem;
  font-weight: 800;
  color: var(--color-primary);
  text-align: center;
  padding: 1rem 0;
  font-family: var(--font-mono);
}
.counter-btns { display: flex; gap: 0.5rem; justify-content: center; }

.id-picker { display: flex; gap: 0.5rem; margin-bottom: 0.75rem; flex-wrap: wrap; }

@media (max-width: 700px) {
  .ep-header, .ep-row { grid-template-columns: 60px 1fr; }
  .ep-file, .ep-desc { display: none; }
}
</style>

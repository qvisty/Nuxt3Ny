<script setup lang="ts">
/**
 * Server Advanced-siden demonstrerer:
 * - getQuery() – URL-query parametre
 * - readMultipartFormData() – filupload
 * - getRequestHeader() / useRequestHeaders() client-side
 * - server/routes/ vs server/api/
 * - defineRouteRules() caching
 * - Nitro storage
 */
useHead({ title: 'Nuxt 3 Demo – Avanceret Server' })

// ── Search med getQuery ───────────────────────────────────────────────────────
const searchQuery    = ref('')
const searchCategory = ref('')
const { data: searchResults, refresh: doSearch } = await useFetch(
  () => `/api/search?q=${searchQuery.value}&category=${searchCategory.value}&limit=8`,
  { watch: [searchQuery, searchCategory] },
)

// ── Filupload demo ────────────────────────────────────────────────────────────
const uploadResult = ref<object | null>(null)
const uploadLoading = ref(false)

const handleUpload = async (event: Event) => {
  const input = event.target as HTMLInputElement
  if (!input.files?.length) return

  uploadLoading.value = true
  const formData = new FormData()
  for (const file of input.files) {
    formData.append('file', file)
  }
  formData.append('metadata', JSON.stringify({ uploadedAt: new Date().toISOString() }))

  try {
    uploadResult.value = await $fetch('/api/upload', { method: 'POST', body: formData })
  } finally {
    uploadLoading.value = false
  }
}

// ── Headers + cookies fra server ─────────────────────────────────────────────
const { data: headerData, refresh: refreshHeaders } = await useFetch('/api/headers')

// ── useRequestHeaders() – klient-side adgang til request headers ─────────────
// Fungerer under SSR – returnerer headers fra den aktuelle request
const requestHeaders = useRequestHeaders(['accept-language', 'user-agent'])

// ── server/routes/ vs server/api/ ────────────────────────────────────────────
const categories = ['composables', 'server', 'routing', 'plugins', 'config']
</script>

<template>
  <div>
    <h1 class="page-title">Avanceret Server (Nitro)</h1>
    <p class="page-subtitle">
      getQuery(), readMultipartFormData(), useRequestHeaders(), server/routes/, caching.
    </p>

    <!-- getQuery demo -->
    <section class="section">
      <h2 class="section-title">🔍 getQuery() – søgning med query-params</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Live søgning – /api/search?q=...</div>
          <input
            v-model="searchQuery"
            class="demo-input"
            placeholder="Søg efter useFetch, useState..."
            style="margin-bottom:.5rem;"
          />
          <div style="display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:.75rem;">
            <button
              v-for="cat in ['', ...categories]"
              :key="cat"
              :class="`btn btn-${searchCategory === cat ? 'primary' : 'ghost'}`"
              style="padding:.25rem .6rem;font-size:.75rem;"
              @click="searchCategory = cat"
            >{{ cat || 'Alle' }}</button>
          </div>
          <div v-if="searchResults" class="search-results">
            <div v-for="r in searchResults.results" :key="r.id" class="search-row">
              <code class="sr-title">{{ r.title }}</code>
              <span :class="`badge badge-${r.category === 'server' ? 'orange' : r.category === 'composables' ? 'green' : 'blue'}`">
                {{ r.category }}
              </span>
              <span class="sr-desc">{{ r.desc }}</span>
            </div>
            <div v-if="!searchResults.results.length" style="color:var(--color-text-dim);font-size:.85rem;">
              Ingen resultater for "{{ searchQuery }}"
            </div>
          </div>
        </div>
        <CodeBlock
          label="server/api/search.get.ts"
          :code='`<span class=&quot;kw&quot;>export default</span> <span class=&quot;fn&quot;>defineEventHandler</span>((event) => {
  <span class=&quot;cmt&quot;>// getQuery() parser ?q=...&limit=...&category=...</span>
  <span class=&quot;kw&quot;>const</span> query = <span class=&quot;fn&quot;>getQuery</span>(event)

  <span class=&quot;kw&quot;>const</span> q        = String(query.q ?? <span class=&quot;str&quot;>\'\'</span>)
  <span class=&quot;kw&quot;>const</span> limit    = Number(query.limit ?? <span class=&quot;num&quot;>10</span>)
  <span class=&quot;kw&quot;>const</span> category = String(query.category ?? <span class=&quot;str&quot;>\'\'</span>)

  <span class=&quot;kw&quot;>return</span> { results: dataset.<span class=&quot;fn&quot;>filter</span>(...) }
})`'
        />
      </div>
    </section>

    <!-- Filupload -->
    <section class="section">
      <h2 class="section-title">📁 readMultipartFormData() – filupload</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Upload filer til /api/upload</div>
          <label class="upload-area">
            <input type="file" multiple @change="handleUpload" style="display:none;" />
            <span v-if="!uploadLoading">📁 Klik for at vælge filer (eller træk hertil)</span>
            <span v-else>Uploader...</span>
          </label>
          <div v-if="uploadResult" class="result-box" style="margin-top:.75rem;font-size:.78rem;">
            <pre>{{ JSON.stringify(uploadResult, null, 2) }}</pre>
          </div>
        </div>
        <CodeBlock
          label="server/api/upload.post.ts"
          :code='`<span class=&quot;kw&quot;>export default</span> <span class=&quot;fn&quot;>defineEventHandler</span>(<span class=&quot;kw&quot;>async</span> (event) => {
  <span class=&quot;cmt&quot;>// Parser multipart/form-data</span>
  <span class=&quot;kw&quot;>const</span> form = <span class=&quot;kw&quot;>await</span> <span class=&quot;fn&quot;>readMultipartFormData</span>(event)

  <span class=&quot;kw&quot;>return</span> form.<span class=&quot;fn&quot;>map</span>(field => ({
    name:     field.name,
    filename: field.filename,
    type:     field.type,
    size:     field.data.length,
  }))
  <span class=&quot;cmt&quot;>// field.data = Buffer (gem til S3, disk etc.)</span>
})`'
        />
      </div>
    </section>

    <!-- Request headers -->
    <section class="section">
      <h2 class="section-title">📋 useRequestHeaders() – SSR request headers</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Client-side adgang til request headers</div>
          <div class="result-box" style="font-size:.78rem;line-height:2;">
            <div v-for="(val, key) in requestHeaders" :key="key">
              <span style="color:var(--color-accent)">{{ key }}:</span>
              {{ val?.slice(0, 80) || '(ikke sat)' }}
            </div>
          </div>
          <p class="card-desc" style="margin-top:.5rem;">
            <code>useRequestHeaders()</code> giver adgang til request-headers under SSR.
            Nyttigt til sprog-detektion og authentication.
          </p>
        </div>
        <div class="card">
          <div class="card-title">
            Server-side headers via /api/headers
            <button class="btn btn-ghost" style="padding:.15rem .4rem;font-size:.72rem;" @click="refreshHeaders">↻</button>
          </div>
          <div v-if="headerData" class="result-box" style="font-size:.78rem;line-height:1.8;">
            <div><span class="k">visitCount:</span> {{ headerData.visitCount }}</div>
            <div><span class="k">ip:</span> {{ headerData.ip }}</div>
            <div><span class="k">acceptLang:</span> {{ headerData.acceptLang }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- server/routes/ vs server/api/ -->
    <section class="section">
      <h2 class="section-title">📄 server/routes/ – non-JSON server ruter</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">RSS feed: /rss.xml</div>
          <p class="card-desc" style="margin-bottom:.75rem;">
            <code>server/routes/rss.xml.ts</code> returnerer XML med korrekt Content-Type.
            Bruges til RSS-feeds, sitemaps, webhooks.
          </p>
          <NuxtLink to="/rss.xml" external target="_blank" class="btn btn-outline">
            Åbn /rss.xml ↗
          </NuxtLink>
        </div>
        <CodeBlock
          label="server/routes/ vs server/api/"
          :code='`<span class=&quot;cmt&quot;>// server/api/data.get.ts → /api/data (JSON)</span>
<span class=&quot;kw&quot;>export default</span> <span class=&quot;fn&quot;>defineEventHandler</span>(() => {
  <span class=&quot;kw&quot;>return</span> { json: <span class=&quot;str&quot;>\'automatisk\'</span> }
})

<span class=&quot;cmt&quot;>// server/routes/feed.xml.ts → /feed.xml (XML)</span>
<span class=&quot;kw&quot;>export default</span> <span class=&quot;fn&quot;>defineEventHandler</span>((event) => {
  <span class=&quot;fn&quot;>setResponseHeader</span>(event,
    <span class=&quot;str&quot;>\'Content-Type\'</span>, <span class=&quot;str&quot;>\'application/rss+xml\'</span>
  )
  <span class=&quot;kw&quot;>return</span> <span class=&quot;str&quot;>\`&lt;?xml version="1.0"?&gt;...\`</span>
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
.k { color: var(--color-accent); margin-right: .3rem; }

.search-results { display: flex; flex-direction: column; gap: .35rem; max-height: 280px; overflow-y: auto; }
.search-row {
  display: grid;
  grid-template-columns: auto auto 1fr;
  gap: .5rem;
  align-items: center;
  padding: .35rem 0;
  border-bottom: 1px solid var(--color-border);
  font-size: .8rem;
}
.sr-title { color: var(--color-primary); font-size: .78rem; background: none; padding: 0; }
.sr-desc  { color: var(--color-text-muted); font-size: .75rem; }

.upload-area {
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px dashed var(--color-border);
  border-radius: var(--radius);
  padding: 2rem;
  cursor: pointer;
  color: var(--color-text-muted);
  font-size: .88rem;
  transition: border-color .15s;
}
.upload-area:hover { border-color: var(--color-primary); }
</style>

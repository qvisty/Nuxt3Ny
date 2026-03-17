<script setup lang="ts">
/**
 * Cookies & Storage siden demonstrerer:
 * - useCookie() – SSR-sikker cookie, deles server/client
 * - Cookie-optioner (maxAge, sameSite, httpOnly, secure)
 * - Nitro useStorage() via server API
 * - CRUD-operationer på storage
 * - Server-side cookie sætning (via /api/headers)
 */
useHead({ title: 'Nuxt 3 Demo – Cookies & Storage' })

// ── useCookie() – SSR-sikker ──────────────────────────────────────────────────
// Nøglen 'demo-name' er unik – cookies lever i browser og på server under SSR
const nameCookie    = useCookie<string>('demo-name',  { default: () => 'Anonym', maxAge: 60 * 60 * 24 })
const counterCookie = useCookie<number>('demo-count', { default: () => 0 })
const themeCookie   = useCookie<'dark' | 'light'>('demo-theme', {
  default: () => 'dark',
  sameSite: 'lax',
  maxAge:   60 * 60 * 24 * 30, // 30 dage
})

const incrementCookie = () => { counterCookie.value++ }
const resetCookie     = () => {
  counterCookie.value = 0
  nameCookie.value    = 'Anonym'
}

// ── Nitro Storage (via API) ───────────────────────────────────────────────────
const { data: storageData, refresh: refreshStorage } = await useFetch('/api/storage')

const newKey   = ref('')
const newValue = ref('')
const storageLoading = ref(false)

const saveToStorage = async () => {
  if (!newKey.value) return
  storageLoading.value = true
  await $fetch(`/api/storage/${newKey.value}`, {
    method: 'PUT',
    body: { value: newValue.value || null },
  })
  await refreshStorage()
  newKey.value = newValue.value = ''
  storageLoading.value = false
}

const deleteFromStorage = async (key: string) => {
  await $fetch(`/api/storage/${key}`, { method: 'DELETE' })
  await refreshStorage()
}

// ── Server-side cookie via /api/headers ───────────────────────────────────────
const { data: headerData, refresh: refreshHeaders } = await useFetch('/api/headers')
</script>

<template>
  <div>
    <h1 class="page-title">Cookies & Storage</h1>
    <p class="page-subtitle">
      <code>useCookie()</code> er SSR-sikker – cookie-værdien er tilgængelig på server OG client.
      Nitro <code>useStorage()</code> giver key-value persistens.
    </p>

    <!-- useCookie -->
    <section class="section">
      <h2 class="section-title">🍪 useCookie() – live demo</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Reactive cookies</div>
          <div class="cookie-row">
            <span class="ck">demo-name:</span>
            <input v-model="nameCookie" class="demo-input" style="max-width:160px;" placeholder="Dit navn" />
          </div>
          <div class="cookie-row">
            <span class="ck">demo-count:</span>
            <strong style="color:var(--color-primary);font-family:var(--font-mono);">{{ counterCookie }}</strong>
            <button class="btn btn-ghost" style="padding:.25rem .6rem;font-size:.8rem;" @click="incrementCookie">+1</button>
          </div>
          <div class="cookie-row">
            <span class="ck">demo-theme:</span>
            <button
              class="btn btn-ghost"
              style="padding:.25rem .6rem;font-size:.8rem;"
              @click="themeCookie = themeCookie === 'dark' ? 'light' : 'dark'"
            >{{ themeCookie }}</button>
          </div>
          <div style="margin-top:1rem;display:flex;gap:.5rem;">
            <button class="btn btn-ghost" @click="resetCookie">Reset cookies</button>
          </div>
          <p class="card-desc" style="margin-top:.75rem;">
            Opdater siden – cookieværdierne bevares! De er SSR-hydreret og lever i browseren.
          </p>
        </div>
        <CodeBlock
          label="useCookie() – options"
          :code='`<span class=&quot;cmt&quot;>// Basis – string cookie</span>
<span class=&quot;kw&quot;>const</span> name = <span class=&quot;fn&quot;>useCookie</span>&lt;<span class=&quot;num&quot;>string</span>&gt;(<span class=&quot;str&quot;>\'demo-name\'</span>, {
  default: () => <span class=&quot;str&quot;>\'Anonym\'</span>,
  maxAge:  <span class=&quot;num&quot;>86400</span>,   <span class=&quot;cmt&quot;>// sekunder</span>
  sameSite: <span class=&quot;str&quot;>\'lax\'</span>,
  httpOnly: <span class=&quot;kw&quot;>false</span>,   <span class=&quot;cmt&quot;>// true = kun server</span>
  secure:   <span class=&quot;kw&quot;>false</span>,   <span class=&quot;cmt&quot;>// true = kun HTTPS</span>
  path:     <span class=&quot;str&quot;>\'/\'</span>,
})

<span class=&quot;cmt&quot;>// Skriv til cookie (reaktivt)</span>
name.value = <span class=&quot;str&quot;>\'Anders\'</span>

<span class=&quot;cmt&quot;>// Slet cookie</span>
name.value = <span class=&quot;kw&quot;>null</span>`'
        />
      </div>
    </section>

    <!-- Nitro Storage -->
    <section class="section">
      <h2 class="section-title">💾 Nitro Storage – key/value store</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">
            In-memory storage
            <span class="badge badge-orange">memory driver</span>
          </div>
          <div class="storage-form">
            <input v-model="newKey"   class="demo-input" placeholder="Nøgle (fx: brugernavn)" />
            <input v-model="newValue" class="demo-input" placeholder="Værdi" style="margin-top:.4rem;" />
            <button
              class="btn btn-primary"
              style="margin-top:.5rem;"
              :disabled="!newKey || storageLoading"
              @click="saveToStorage"
            >Gem i storage</button>
          </div>

          <div style="margin-top:1rem;">
            <div v-if="!storageData?.keys?.length" style="color:var(--color-text-dim);font-size:.85rem;">
              Storage er tom – tilføj en nøgle ovenfor.
            </div>
            <div v-for="key in storageData?.keys" :key="key" class="storage-row">
              <span class="skey">{{ key }}</span>
              <span class="sval">{{ JSON.stringify(storageData?.entries?.[key]) }}</span>
              <button class="btn btn-danger" style="padding:.2rem .5rem;font-size:.75rem;" @click="deleteFromStorage(key)">✕</button>
            </div>
          </div>
        </div>
        <CodeBlock
          label="server/api/storage/[key].ts"
          :code='`<span class=&quot;cmt&quot;>// useStorage() er auto-import i server-kode</span>
<span class=&quot;kw&quot;>const</span> storage = <span class=&quot;fn&quot;>useStorage</span>(<span class=&quot;str&quot;>\'data\'</span>)

<span class=&quot;cmt&quot;>// Skriv</span>
<span class=&quot;kw&quot;>await</span> storage.<span class=&quot;fn&quot;>setItem</span>(<span class=&quot;str&quot;>\'key\'</span>, value)

<span class=&quot;cmt&quot;>// Læs</span>
<span class=&quot;kw&quot;>const</span> val = <span class=&quot;kw&quot;>await</span> storage.<span class=&quot;fn&quot;>getItem</span>(<span class=&quot;str&quot;>\'key\'</span>)

<span class=&quot;cmt&quot;>// Alle nøgler</span>
<span class=&quot;kw&quot;>const</span> keys = <span class=&quot;kw&quot;>await</span> storage.<span class=&quot;fn&quot;>getKeys</span>()

<span class=&quot;cmt&quot;>// Slet</span>
<span class=&quot;kw&quot;>await</span> storage.<span class=&quot;fn&quot;>removeItem</span>(<span class=&quot;str&quot;>\'key\'</span>)

<span class=&quot;cmt&quot;>// Drivers: memory, fs, redis, cloudflare-kv...</span>`'
        />
      </div>
    </section>

    <!-- Server-side cookies -->
    <section class="section">
      <h2 class="section-title">🔒 Server-side cookies (setCookie / getCookie)</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">
            /api/headers response
            <button class="btn btn-ghost" style="padding:.2rem .5rem;font-size:.75rem;" @click="refreshHeaders">↻</button>
          </div>
          <div v-if="headerData" class="result-box" style="font-size:.78rem;line-height:1.8;">
            <div><span class="k">visitCount:</span> {{ headerData.visitCount }} (sættes via setCookie i server)</div>
            <div><span class="k">userAgent:</span> {{ headerData.userAgent?.slice(0, 60) }}...</div>
            <div><span class="k">ip:</span> {{ headerData.ip }}</div>
          </div>
          <p class="card-desc" style="margin-top:.5rem;">
            Tryk ↻ – tæller stiger fordi serveren sætter en <code>visit-count</code> cookie.
          </p>
        </div>
        <CodeBlock
          label="server/api/headers.get.ts"
          :code='`<span class=&quot;kw&quot;>export default</span> <span class=&quot;fn&quot;>defineEventHandler</span>((event) => {
  <span class=&quot;cmt&quot;>// Læs cookie fra request</span>
  <span class=&quot;kw&quot;>const</span> count = <span class=&quot;fn&quot;>getCookie</span>(event, <span class=&quot;str&quot;>\'visit-count\'</span>)

  <span class=&quot;cmt&quot;>// Sæt cookie i response</span>
  <span class=&quot;fn&quot;>setCookie</span>(event, <span class=&quot;str&quot;>\'visit-count\'</span>, String(+count + <span class=&quot;num&quot;>1</span>), {
    maxAge:   <span class=&quot;num&quot;>604800</span>,  <span class=&quot;cmt&quot;>// 7 dage</span>
    sameSite: <span class=&quot;str&quot;>\'lax\'</span>,
    path:     <span class=&quot;str&quot;>\'/\'</span>,
  })

  <span class=&quot;cmt&quot;>// getRequestIP – klient-IP</span>
  <span class=&quot;kw&quot;>const</span> ip = <span class=&quot;fn&quot;>getRequestIP</span>(event, { xForwardedFor: <span class=&quot;kw&quot;>true</span> })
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

.cookie-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--color-border);
}
.ck { font-family: var(--font-mono); font-size: 0.78rem; color: var(--color-text-muted); min-width: 100px; }

.storage-form { display: flex; flex-direction: column; }
.storage-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0;
  border-bottom: 1px solid var(--color-border);
  font-size: 0.82rem;
}
.skey { font-family: var(--font-mono); color: var(--color-accent); min-width: 80px; }
.sval { color: var(--color-primary); flex: 1; word-break: break-all; }
</style>

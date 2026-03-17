<script setup lang="ts">
/**
 * Realtime-siden demonstrerer:
 * - Server-Sent Events (SSE) med EventSource API
 * - Nitro createEventStream() fra h3
 * - Real-time data fra server uden polling
 * - Automatisk reconnect
 * - WebSocket sammenligning
 */
useHead({ title: 'Nuxt 3 Demo – Realtime SSE' })

interface SSEMessage {
  tick: number
  serverTime: string
  random: number
  message: string | null
}

const connected   = ref(false)
const messages    = ref<SSEMessage[]>([])
const lastMessage = ref<SSEMessage | null>(null)
const eventSource = ref<EventSource | null>(null)
const error       = ref<string | null>(null)

const connect = () => {
  if (eventSource.value) return

  // EventSource: browser-native SSE klient
  const es = new EventSource('/api/sse')
  eventSource.value = es
  connected.value   = true
  error.value       = null

  es.onmessage = (event) => {
    const data = JSON.parse(event.data) as SSEMessage
    lastMessage.value = data
    messages.value.unshift(data)
    if (messages.value.length > 20) messages.value.pop()
  }

  es.onerror = () => {
    connected.value = false
    error.value = 'Forbindelse mistet – server stoppede stream'
    es.close()
    eventSource.value = null
  }
}

const disconnect = () => {
  eventSource.value?.close()
  eventSource.value = null
  connected.value   = false
}

// Ryd op ved unmount
onUnmounted(disconnect)

// Gauge beregning
const gaugePercent = computed(() => lastMessage.value?.random ?? 0)
</script>

<template>
  <div>
    <h1 class="page-title">Realtime – Server-Sent Events</h1>
    <p class="page-subtitle">
      SSE er en envejs-stream fra server til client. Nitro bruger <code>createEventStream()</code> fra h3.
    </p>

    <!-- Connect/disconnect -->
    <section class="section">
      <h2 class="section-title">📺 Live SSE Stream – /api/sse</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">
            Stream status
            <span :class="`status-dot ${connected ? 'green' : 'red'}`" />
            <span class="badge" :class="connected ? 'badge-green' : 'badge-red'">
              {{ connected ? 'FORBUNDET' : 'AFBRUDT' }}
            </span>
          </div>

          <div style="display:flex;gap:.5rem;margin-bottom:1rem;">
            <button class="btn btn-primary" :disabled="connected" @click="connect">
              ▶ Forbind
            </button>
            <button class="btn btn-ghost" :disabled="!connected" @click="disconnect">
              ■ Afbryd
            </button>
          </div>

          <!-- Live gauge -->
          <div v-if="lastMessage" class="gauge-wrap">
            <div class="gauge-label">Random value: {{ lastMessage.random }}</div>
            <div class="gauge-track">
              <div class="gauge-fill" :style="{ width: `${gaugePercent}%` }" />
            </div>
            <div class="gauge-meta">
              Tick #{{ lastMessage.tick }} ·
              {{ new Date(lastMessage.serverTime).toLocaleTimeString('da-DK') }}
            </div>
          </div>
          <div v-else style="color:var(--color-text-dim);font-size:.85rem;padding:1rem 0;">
            Klik Forbind for at starte stream...
          </div>

          <!-- Special messages -->
          <div v-if="lastMessage?.message" class="special-msg">
            🎉 {{ lastMessage.message }}
          </div>

          <div v-if="error" class="error-box">{{ error }}</div>
        </div>

        <!-- Message log -->
        <div>
          <div class="code-label">Seneste beskeder (maks 20)</div>
          <div class="code-block msg-log">
            <div v-if="!messages.length" style="color:var(--color-text-dim)">Afventer beskeder...</div>
            <div v-for="(msg, i) in messages" :key="msg.tick" class="msg-row" :style="{ opacity: 1 - i * 0.04 }">
              <span class="msg-tick">#{{ msg.tick }}</span>
              <span class="msg-time">{{ new Date(msg.serverTime).toLocaleTimeString('da-DK') }}</span>
              <span class="msg-val">{{ msg.random }}</span>
              <span v-if="msg.message" class="msg-special">{{ msg.message }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Server kode -->
    <section class="section">
      <h2 class="section-title">⚙️ Server-kode</h2>
      <div class="grid grid-2">
        <CodeBlock
          label="server/api/sse.get.ts"
          :code='`<span class=&quot;kw&quot;>import</span> { createEventStream } <span class=&quot;kw&quot;>from</span> <span class=&quot;str&quot;>\'h3\'</span>

<span class=&quot;kw&quot;>export default</span> <span class=&quot;fn&quot;>defineEventHandler</span>(<span class=&quot;kw&quot;>async</span> (event) => {
  <span class=&quot;kw&quot;>const</span> stream = <span class=&quot;fn&quot;>createEventStream</span>(event)
  <span class=&quot;kw&quot;>let</span> tick = <span class=&quot;num&quot;>0</span>

  <span class=&quot;kw&quot;>const</span> interval = <span class=&quot;fn&quot;>setInterval</span>(<span class=&quot;kw&quot;>async</span> () => {
    <span class=&quot;kw&quot;>await</span> stream.<span class=&quot;fn&quot;>push</span>(
      JSON.<span class=&quot;fn&quot;>stringify</span>({ tick: ++tick, time: <span class=&quot;kw&quot;>new</span> Date() })
    )
  }, <span class=&quot;num&quot;>1000</span>)

  stream.<span class=&quot;fn&quot;>onClosed</span>(() => <span class=&quot;fn&quot;>clearInterval</span>(interval))
  <span class=&quot;kw&quot;>return</span> stream.<span class=&quot;fn&quot;>send</span>()  <span class=&quot;cmt&quot;>// hold forbindelsen åben</span>
})`'
        />
        <CodeBlock
          label="Client: EventSource API"
          :code='`<span class=&quot;cmt&quot;>// Browser-native – ingen bibliotek nødvendig</span>
<span class=&quot;kw&quot;>const</span> es = <span class=&quot;kw&quot;>new</span> <span class=&quot;fn&quot;>EventSource</span>(<span class=&quot;str&quot;>\'/api/sse\'</span>)

es.<span class=&quot;fn&quot;>onmessage</span> = (event) => {
  <span class=&quot;kw&quot;>const</span> data = JSON.<span class=&quot;fn&quot;>parse</span>(event.data)
  console.<span class=&quot;fn&quot;>log</span>(data.tick, data.serverTime)
}

es.<span class=&quot;fn&quot;>onerror</span> = () => {
  <span class=&quot;cmt&quot;>// Auto-reconnect forsøges af browseren</span>
  es.<span class=&quot;fn&quot;>close</span>()
}

<span class=&quot;cmt&quot;>// Luk forbindelsen</span>
es.<span class=&quot;fn&quot;>close</span>()`'
        />
      </div>
    </section>

    <!-- SSE vs WebSocket vs Polling -->
    <section class="section">
      <h2 class="section-title">⚖️ SSE vs WebSocket vs Polling</h2>
      <div class="grid grid-3">
        <FeatureCard
          icon="📺"
          title="SSE (dette eksempel)"
          desc="Envejs: server→client. HTTP/1.1. Auto-reconnect. Perfekt til dashboards, live feeds, notifikationer."
          badge="Anbefalet til feeds"
          badge-type="green"
        />
        <FeatureCard
          icon="🔄"
          title="WebSocket"
          desc="Tovejs: client↔server. Separat protokol. Perfekt til chat, multiplayer, real-time editors."
          badge="Tovejs"
          badge-type="blue"
        />
        <FeatureCard
          icon="⏱️"
          title="Polling"
          desc="Client forespørger server med interval. Simpelt men ineffektivt. useFetch med refresh()."
          badge="Simpel"
          badge-type="orange"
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

.gauge-wrap { margin: 0.75rem 0; }
.gauge-label { font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 0.4rem; }
.gauge-track {
  height: 12px;
  background: var(--color-surface-2);
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid var(--color-border);
}
.gauge-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
  border-radius: 6px;
  transition: width 0.5s ease;
}
.gauge-meta { font-size: 0.75rem; color: var(--color-text-dim); margin-top: 0.3rem; }

.special-msg {
  background: rgba(0,220,130,0.1);
  border: 1px solid rgba(0,220,130,0.3);
  border-radius: var(--radius-sm);
  padding: 0.5rem 0.75rem;
  font-size: 0.88rem;
  margin-top: 0.75rem;
  color: var(--color-primary);
}

.error-box {
  background: rgba(248,113,113,0.1);
  border: 1px solid rgba(248,113,113,0.3);
  border-radius: var(--radius-sm);
  padding: 0.5rem 0.75rem;
  font-size: 0.82rem;
  color: var(--color-error);
  margin-top: 0.75rem;
}

.msg-log { max-height: 320px; overflow-y: auto; }
.msg-row {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  padding: 0.25rem 0;
  border-bottom: 1px solid rgba(46,51,71,0.5);
  font-size: 0.78rem;
}
.msg-tick  { color: var(--color-text-dim); min-width: 35px; font-family: var(--font-mono); }
.msg-time  { color: var(--color-text-muted); min-width: 75px; }
.msg-val   { color: var(--color-primary); font-family: var(--font-mono); min-width: 30px; }
.msg-special { color: var(--color-warning); font-size: 0.72rem; }
</style>

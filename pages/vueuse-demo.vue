<script setup lang="ts">
/**
 * VueUse-siden demonstrerer:
 * - useLocalStorage – persistens i localStorage
 * - useDark – dark/light mode
 * - useClipboard – kopier til udklipsholder
 * - useOnline – netværksstatus
 * - useMouse – mus-position
 * - useMediaQuery – responsive breakpoints
 * - useDebounce – throttle input
 * - useGeolocation – GPS (med tilladelse)
 * - useWindowSize – vindue-dimensioner
 * - useEventListener – event binding
 *
 * Alle auto-importeres via @vueuse/nuxt modul.
 */
useHead({ title: 'Nuxt 3 Demo – VueUse' })

// ── useLocalStorage: Reaktiv localStorage-binding ─────────────────────────────
const storedName  = useLocalStorage('vueuse-name',  'Bruger')
const storedCount = useLocalStorage('vueuse-count', 0)

// ── useDark: System/manual dark mode ─────────────────────────────────────────
// (Demonstreres som koncept – vi bruger vores eget CSS-tema)
const isDark = useDark()
const toggleDark = useToggle(isDark)

// ── useClipboard ──────────────────────────────────────────────────────────────
const { copy, copied, isSupported: clipboardSupported } = useClipboard()
const clipboardText = ref('Nuxt 3 er fantastisk! 🚀')

// ── useOnline: Netværksstatus ──────────────────────────────────────────────────
const isOnline = useOnline()

// ── useMouse: Mus-position ────────────────────────────────────────────────────
const { x: mouseX, y: mouseY } = useMouse()

// ── useWindowSize ─────────────────────────────────────────────────────────────
const { width: winWidth, height: winHeight } = useWindowSize()

// ── useMediaQuery ─────────────────────────────────────────────────────────────
const isMobile  = useMediaQuery('(max-width: 640px)')
const isTablet  = useMediaQuery('(max-width: 1024px)')
const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

// ── useDebounce (vores custom, men VueUse har refDebounced) ──────────────────
const searchInput    = ref('')
const debouncedInput = useDebounce(searchInput, 400)

// ── useGeolocation ────────────────────────────────────────────────────────────
const { coords, isSupported: geoSupported, error: geoError, resume: getLocation } = useGeolocation({
  immediate: false, // Spørg ikke automatisk
})

// ── useEventListener ──────────────────────────────────────────────────────────
const keyLog = ref<string[]>([])
useEventListener('keydown', (e: KeyboardEvent) => {
  keyLog.value.unshift(e.key)
  if (keyLog.value.length > 8) keyLog.value.pop()
})

// ── useColorMode (VueUse) ─────────────────────────────────────────────────────
const colorMode = useColorMode()
</script>

<template>
  <div>
    <h1 class="page-title">VueUse</h1>
    <p class="page-subtitle">
      200+ utility composables auto-importeret via <code>@vueuse/nuxt</code>. Browser-API'er gjort reaktive.
    </p>

    <!-- localStorage + online -->
    <section class="section">
      <h2 class="section-title">💾 useLocalStorage + useOnline</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">useLocalStorage – persisteret data</div>
          <p class="card-desc" style="margin-bottom:.75rem;">
            Synkroniseres automatisk med <code>localStorage</code>. Bevares efter reload!
          </p>
          <input v-model="storedName" class="demo-input" placeholder="Dit navn" style="margin-bottom:.5rem;" />
          <div style="display:flex;align-items:center;gap:.75rem;">
            <span style="font-size:.85rem;color:var(--color-text-muted);">Tæller:</span>
            <strong style="color:var(--color-primary);font-family:var(--font-mono);font-size:1.5rem;">{{ storedCount }}</strong>
            <button class="btn btn-ghost" style="padding:.25rem .6rem;" @click="storedCount++">+</button>
            <button class="btn btn-ghost" style="padding:.25rem .6rem;" @click="storedCount = 0">Reset</button>
          </div>
          <div class="result-box" style="margin-top:.75rem;font-size:.82rem;">
            Hej {{ storedName }}! Du har klikket {{ storedCount }} gange.<br>
            Genindlæs siden – data bevares i localStorage.
          </div>
        </div>
        <div class="card">
          <div class="card-title">useOnline + useWindowSize</div>
          <div class="status-row">
            <span class="status-dot" :class="isOnline ? 'green' : 'red'" />
            <span>Netværk: <strong>{{ isOnline ? 'Online' : 'Offline' }}</strong></span>
          </div>
          <div class="status-row">
            <span class="status-dot green" />
            <span>Vinduesstørrelse: <strong>{{ winWidth }} × {{ winHeight }}px</strong></span>
          </div>
          <div class="status-row">
            <span class="status-dot" :class="isMobile ? 'orange' : 'green'" />
            <span>Mobil: <strong>{{ isMobile ? 'Ja' : 'Nej' }}</strong></span>
          </div>
          <div class="status-row">
            <span class="status-dot" :class="isTablet ? 'orange' : 'green'" />
            <span>Tablet: <strong>{{ isTablet ? 'Ja' : 'Nej' }}</strong></span>
          </div>
          <div class="status-row">
            <span class="status-dot" :class="prefersReducedMotion ? 'orange' : 'green'" />
            <span>Reduceret bevægelse: <strong>{{ prefersReducedMotion ? 'Ja' : 'Nej' }}</strong></span>
          </div>
          <CodeBlock
            style="margin-top:.75rem;"
            :code='`<span class=&quot;kw&quot;>const</span> isOnline = <span class=&quot;fn&quot;>useOnline</span>()
<span class=&quot;kw&quot;>const</span> { width, height } = <span class=&quot;fn&quot;>useWindowSize</span>()
<span class=&quot;kw&quot;>const</span> isMobile = <span class=&quot;fn&quot;>useMediaQuery</span>(<span class=&quot;str&quot;>\'(max-width: 640px)\'</span>)`'
          />
        </div>
      </div>
    </section>

    <!-- Mouse + keyboard -->
    <section class="section">
      <h2 class="section-title">🖱️ useMouse + useEventListener</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">useMouse – live mus-position</div>
          <div class="mouse-display">
            X: <span>{{ mouseX }}</span> · Y: <span>{{ mouseY }}</span>
          </div>
          <div class="mouse-track">
            <div
              class="mouse-dot"
              :style="{
                left: `${Math.min(Math.max(mouseX - 50, 0), 100)}%`,
                top:  `${Math.min(Math.max(mouseY / 10, 0), 90)}%`
              }"
            />
          </div>
          <CodeBlock
            style="margin-top:.75rem;"
            :code='`<span class=&quot;kw&quot;>const</span> { x, y } = <span class=&quot;fn&quot;>useMouse</span>()
<span class=&quot;cmt&quot;>// x og y er refs der opdateres ved mousemove</span>`'
          />
        </div>
        <div class="card">
          <div class="card-title">useEventListener – tastatur</div>
          <p class="card-desc" style="margin-bottom:.75rem;">
            Tryk på tastaturet – eventlistener ryddes automatisk op ved unmount.
          </p>
          <div class="key-log">
            <div v-if="!keyLog.length" style="color:var(--color-text-dim);">Tryk en tast...</div>
            <div v-for="(key, i) in keyLog" :key="i" class="key-pill" :style="{ opacity: 1 - i * 0.1 }">
              {{ key === ' ' ? '␣ Space' : key }}
            </div>
          </div>
          <CodeBlock
            style="margin-top:.75rem;"
            :code='`<span class=&quot;cmt&quot;>// Auto-cleanup ved unmount</span>
<span class=&quot;fn&quot;>useEventListener</span>(<span class=&quot;str&quot;>\'keydown\'</span>, (e) => {
  console.<span class=&quot;fn&quot;>log</span>(e.key)
})`'
          />
        </div>
      </div>
    </section>

    <!-- Clipboard + Debounce -->
    <section class="section">
      <h2 class="section-title">📋 useClipboard + useDebounce</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">useClipboard</div>
          <input v-model="clipboardText" class="demo-input" style="margin-bottom:.5rem;" />
          <button
            class="btn"
            :class="copied ? 'btn-primary' : 'btn-outline'"
            :disabled="!clipboardSupported"
            @click="copy(clipboardText)"
          >
            {{ copied ? '✓ Kopieret!' : 'Kopier til udklipsholder' }}
          </button>
          <CodeBlock
            style="margin-top:.75rem;"
            :code='`<span class=&quot;kw&quot;>const</span> { copy, copied } = <span class=&quot;fn&quot;>useClipboard</span>()
<span class=&quot;cmt&quot;>// copied er automatisk false efter 1.5s</span>
copy(<span class=&quot;str&quot;>\'Tekst at kopiere\'</span>)`'
          />
        </div>
        <div class="card">
          <div class="card-title">useDebounce (custom composable)</div>
          <input v-model="searchInput" class="demo-input" placeholder="Skriv noget..." style="margin-bottom:.75rem;" />
          <div class="debounce-compare">
            <div>
              <span class="dl">Rå (øjeblikkelig):</span>
              <span class="dv">{{ searchInput }}</span>
            </div>
            <div>
              <span class="dl">Debounced (400ms):</span>
              <span class="dv" style="color:var(--color-accent)">{{ debouncedInput }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Geolocation + dark mode -->
    <section class="section">
      <h2 class="section-title">🌍 useGeolocation + useDark</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">useGeolocation</div>
          <button class="btn btn-outline" :disabled="!geoSupported" @click="getLocation">
            📍 Hent position (kræver tilladelse)
          </button>
          <div v-if="geoError" class="result-box" style="margin-top:.75rem;color:var(--color-error);">
            {{ geoError.message }}
          </div>
          <div v-else-if="coords.latitude" class="result-box" style="margin-top:.75rem;font-size:.82rem;">
            Lat: {{ coords.latitude?.toFixed(4) }}<br>
            Lng: {{ coords.longitude?.toFixed(4) }}<br>
            Nøjagtighed: {{ coords.accuracy?.toFixed(0) }}m
          </div>
        </div>
        <div class="card">
          <div class="card-title">useDark + useColorMode</div>
          <div class="status-row" style="margin-bottom:.75rem;">
            <span class="status-dot" :class="isDark ? 'green' : 'orange'" />
            <span>Mørkt tema: <strong>{{ isDark ? 'Ja' : 'Nej' }}</strong></span>
          </div>
          <button class="btn btn-ghost" @click="toggleDark()">Toggle dark/light</button>
          <CodeBlock
            style="margin-top:.75rem;"
            :code='`<span class=&quot;cmt&quot;>// Følger system-præference automatisk</span>
<span class=&quot;kw&quot;>const</span> isDark = <span class=&quot;fn&quot;>useDark</span>()
<span class=&quot;kw&quot;>const</span> toggle = <span class=&quot;fn&quot;>useToggle</span>(isDark)

<span class=&quot;cmt&quot;>// Persisteres i localStorage</span>
<span class=&quot;cmt&quot;>// Tilføjer .dark klasse til &lt;html&gt;</span>`'
          />
        </div>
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

.status-row {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.35rem 0;
  border-bottom: 1px solid var(--color-border);
  font-size: 0.85rem;
}

.mouse-display {
  font-family: var(--font-mono);
  font-size: 1.5rem;
  color: var(--color-primary);
  padding: 0.5rem 0;
}
.mouse-display span { color: var(--color-accent); }

.mouse-track {
  height: 100px;
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  position: relative;
  overflow: hidden;
}
.mouse-dot {
  position: absolute;
  width: 12px; height: 12px;
  background: var(--color-primary);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: left 0.05s, top 0.05s;
  box-shadow: 0 0 8px var(--color-primary);
}

.key-log { display: flex; gap: .4rem; flex-wrap: wrap; min-height: 40px; }
.key-pill {
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 0.25rem 0.6rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--color-primary);
}

.debounce-compare { display: flex; flex-direction: column; gap: .5rem; }
.debounce-compare > div {
  display: flex;
  gap: .5rem;
  align-items: center;
  padding: .35rem 0;
  border-bottom: 1px solid var(--color-border);
  font-size: .85rem;
}
.dl { color: var(--color-text-muted); min-width: 160px; font-size: .78rem; }
.dv { color: var(--color-primary); font-family: var(--font-mono); }
</style>

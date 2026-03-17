<script setup lang="ts">
/**
 * Pinia-siden demonstrerer:
 * - Options-stil store (useCounterStore)
 * - Setup-stil store (useNotesStore)
 * - storeToRefs() – reaktive refs fra store
 * - Actions, Getters
 * - Store-komposition (brug én store i en anden)
 * - Pinia vs useState
 */
useHead({ title: 'Nuxt 3 Demo – Pinia' })

// ── Options-stil store ────────────────────────────────────────────────────────
const counterStore = useCounterStore()

// storeToRefs(): Destrukturer reaktive værdier uden at miste reaktivitet
// VIGTIGT: Destrukturer IKKE direkte! const { count } = store → IKKE reaktiv
const { count, doubled, isPositive, historyLength, step } = storeToRefs(counterStore)

// Actions destruktureres direkte (de er ikke reactive refs)
const { increment, decrement, reset, setStep } = counterStore

// ── Setup-stil store ──────────────────────────────────────────────────────────
const notesStore = useNotesStore()
const { notes, total, done, remaining, allDone } = storeToRefs(notesStore)

const newNote = ref('')
const addNote = () => {
  notesStore.add(newNote.value)
  newNote.value = ''
}
</script>

<template>
  <div>
    <h1 class="page-title">Pinia</h1>
    <p class="page-subtitle">
      Pinia er Nuxt 3's anbefalede state management. Automatisk SSR-support via <code>@pinia/nuxt</code>.
    </p>

    <!-- Options-stil store -->
    <section class="section">
      <h2 class="section-title">🍍 Options-stil Store</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">
            useCounterStore()
            <span class="badge badge-green">stores/counter.ts</span>
          </div>

          <div class="pinia-counter">{{ count }}</div>

          <div class="stat-grid">
            <div class="stat">
              <span class="stat-label">doubled</span>
              <span class="stat-val">{{ doubled }}</span>
            </div>
            <div class="stat">
              <span class="stat-label">isPositive</span>
              <span class="stat-val">{{ isPositive }}</span>
            </div>
            <div class="stat">
              <span class="stat-label">history</span>
              <span class="stat-val">{{ historyLength }} entries</span>
            </div>
            <div class="stat">
              <span class="stat-label">step</span>
              <span class="stat-val">{{ step }}</span>
            </div>
          </div>

          <div class="counter-btns" style="margin:.75rem 0;">
            <button class="btn btn-ghost" @click="decrement">−</button>
            <button class="btn btn-primary" @click="increment">+</button>
            <button class="btn btn-ghost" @click="reset">Reset</button>
          </div>

          <div style="display:flex;gap:.5rem;align-items:center;">
            <label style="font-size:.82rem;color:var(--color-text-muted);">Step:</label>
            <input
              type="number"
              :value="step"
              min="1" max="10"
              class="demo-input"
              style="width:70px;"
              @change="setStep(+($event.target as HTMLInputElement).value)"
            />
          </div>

          <!-- History log -->
          <div style="margin-top:.75rem;">
            <div class="code-label">Action history (storeToRefs)</div>
            <div class="code-block" style="max-height:100px;overflow-y:auto;font-size:.75rem;">
              <div v-if="!counterStore.history.length" style="color:var(--color-text-dim)">Ingen historik endnu</div>
              <div v-for="(h, i) in [...counterStore.history].reverse().slice(0,5)" :key="i">
                {{ h.action }}: {{ h.value }} → {{ h.value + (h.action === 'increment' ? step : -step) }}
              </div>
            </div>
          </div>
        </div>

        <CodeBlock
          label="stores/counter.ts (Options API)"
          :code='`<span class=&quot;kw&quot;>export const</span> useCounterStore = <span class=&quot;fn&quot;>defineStore</span>(<span class=&quot;str&quot;>\'counter\'</span>, {
  state: () => ({
    count: <span class=&quot;num&quot;>0</span>,
    step:  <span class=&quot;num&quot;>1</span>,
  }),

  getters: {
    doubled: (state) => state.count * <span class=&quot;num&quot;>2</span>,
    isPositive: (state) => state.count > <span class=&quot;num&quot;>0</span>,
  },

  actions: {
    increment() { this.count += this.step },
    decrement() { this.count -= this.step },
    reset()     { this.count = <span class=&quot;num&quot;>0</span> },
  }
})

<span class=&quot;cmt&quot;>// I komponent:</span>
<span class=&quot;kw&quot;>const</span> store = <span class=&quot;fn&quot;>useCounterStore</span>()
<span class=&quot;cmt&quot;>// storeToRefs() bevar reaktivitet ved destrukturering</span>
<span class=&quot;kw&quot;>const</span> { count, doubled } = <span class=&quot;fn&quot;>storeToRefs</span>(store)
store.<span class=&quot;fn&quot;>increment</span>()  <span class=&quot;cmt&quot;>// Actions direkte</span>`'
        />
      </div>
    </section>

    <!-- Setup-stil store -->
    <section class="section">
      <h2 class="section-title">🔧 Setup-stil Store (Composition API)</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">
            useNotesStore()
            <span class="badge badge-blue">stores/notes.ts</span>
          </div>

          <div class="notes-stats">
            <span class="badge badge-green">Total: {{ total }}</span>
            <span class="badge badge-blue">Udført: {{ done }}</span>
            <span class="badge badge-orange">Mangler: {{ remaining }}</span>
            <span v-if="allDone" class="badge badge-green">🎉 Alle udført!</span>
          </div>

          <div style="display:flex;gap:.5rem;margin:0.75rem 0;">
            <input
              v-model="newNote"
              class="demo-input"
              placeholder="Ny note..."
              @keyup.enter="addNote"
            />
            <button class="btn btn-primary" @click="addNote">+</button>
          </div>

          <div class="notes-list">
            <div v-for="note in notes" :key="note.id" class="note-row">
              <input
                type="checkbox"
                :checked="note.done"
                @change="notesStore.toggle(note.id)"
              />
              <span :class="{ 'note-done': note.done }">{{ note.text }}</span>
              <button class="note-remove" @click="notesStore.remove(note.id)">✕</button>
            </div>
          </div>
          <button v-if="done > 0" class="btn btn-ghost" style="margin-top:.5rem;font-size:.8rem;" @click="notesStore.clearDone()">
            Ryd udførte
          </button>
        </div>

        <CodeBlock
          label="stores/notes.ts (Setup API)"
          :code='`<span class=&quot;kw&quot;>export const</span> useNotesStore = <span class=&quot;fn&quot;>defineStore</span>(<span class=&quot;str&quot;>\'notes\'</span>, () => {
  <span class=&quot;cmt&quot;>// State = refs</span>
  <span class=&quot;kw&quot;>const</span> notes = <span class=&quot;fn&quot;>ref</span>([])
  <span class=&quot;cmt&quot;>// Getters = computed</span>
  <span class=&quot;kw&quot;>const</span> total = <span class=&quot;fn&quot;>computed</span>(() => notes.value.length)
  <span class=&quot;cmt&quot;>// Actions = functions</span>
  <span class=&quot;kw&quot;>function</span> <span class=&quot;fn&quot;>add</span>(text: string) {
    notes.value.<span class=&quot;fn&quot;>push</span>({ id: Date.now(), text, done: <span class=&quot;kw&quot;>false</span> })
  }
  <span class=&quot;kw&quot;>return</span> { notes, total, add }
})`'
        />
      </div>
    </section>

    <!-- Pinia vs useState -->
    <section class="section">
      <h2 class="section-title">⚖️ Pinia vs useState()</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">useState() – vælg når:</div>
          <ul class="feature-list">
            <li>Simpel værdi delt i få komponenter</li>
            <li>Ingen complex logik/actions</li>
            <li>Hurtigt setup uden boilerplate</li>
            <li>SSR-hydreret uden konfiguration</li>
          </ul>
        </div>
        <div class="card">
          <div class="card-title">Pinia – vælg når:</div>
          <ul class="feature-list">
            <li>Complex state med actions og getters</li>
            <li>DevTools integration og time-travel</li>
            <li>Store komposition (brug en store i anden)</li>
            <li>Plugins (persistens, logging etc.)</li>
            <li>Store-tests med mock</li>
          </ul>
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

.pinia-counter {
  font-size: 4rem;
  font-weight: 800;
  color: var(--color-primary);
  text-align: center;
  padding: 0.5rem 0;
  font-family: var(--font-mono);
}

.stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.4rem; margin: 0.5rem 0; }
.stat {
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 0.4rem 0.6rem;
  display: flex;
  flex-direction: column;
}
.stat-label { font-size: 0.7rem; color: var(--color-text-dim); }
.stat-val   { font-size: 0.9rem; font-weight: 700; color: var(--color-primary); font-family: var(--font-mono); }

.counter-btns { display: flex; gap: .5rem; justify-content: center; }

.notes-stats { display: flex; gap: .4rem; flex-wrap: wrap; margin-bottom: .25rem; }

.notes-list { display: flex; flex-direction: column; gap: 0.35rem; }
.note-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0;
  border-bottom: 1px solid var(--color-border);
  font-size: 0.85rem;
}
.note-done { text-decoration: line-through; color: var(--color-text-dim); }
.note-remove {
  margin-left: auto;
  background: none; border: none;
  color: var(--color-error); cursor: pointer; font-size: 0.75rem;
}

.feature-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.83rem;
  color: var(--color-text-muted);
  margin-top: 0.5rem;
}
.feature-list li { padding-left: 1rem; position: relative; }
.feature-list li::before { content: '✓'; color: var(--color-primary); position: absolute; left: 0; font-size: 0.75rem; }
</style>

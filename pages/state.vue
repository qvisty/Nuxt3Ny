<script setup lang="ts">
/**
 * State-siden demonstrerer:
 * - useState() delt på tværs af komponenter
 * - SSR-sikker state (hydreret fra server)
 * - useCounter composable (fra composables/)
 * - Reaktiv state med computed og watch
 */
useHead({ title: 'Nuxt 3 Demo – State Management' })

const { count, increment, decrement, reset } = useCounter()

// Lokal state (ikke delt)
const localCount = ref(0)

// Shopping cart eksempel med useState
const cart = useState<Array<{ id: number; name: string; qty: number }>>('demo-cart', () => [
  { id: 1, name: 'Nuxt 3 T-shirt', qty: 1 },
])

const addToCart = (item: { id: number; name: string }) => {
  const existing = cart.value.find(i => i.id === item.id)
  if (existing) {
    existing.qty++
  } else {
    cart.value.push({ ...item, qty: 1 })
  }
}

const removeFromCart = (id: number) => {
  cart.value = cart.value.filter(i => i.id !== id)
}

const totalItems = computed(() => cart.value.reduce((s, i) => s + i.qty, 0))

const shopItems = [
  { id: 1, name: 'Nuxt 3 T-shirt' },
  { id: 2, name: 'Vue 3 Hoodie' },
  { id: 3, name: 'Nitro Kaffekrus' },
  { id: 4, name: 'TypeScript Sticker Pack' },
]
</script>

<template>
  <div>
    <h1 class="page-title">State Management</h1>
    <p class="page-subtitle">
      <code>useState()</code> er Nuxt 3's SSR-sikre erstatning for <code>ref()</code> til delt global state.
    </p>

    <!-- useState vs ref -->
    <section class="section">
      <h2 class="section-title">⚖️ useState vs ref</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">useState('counter') – delt</div>
          <p class="card-desc" style="margin-bottom:.75rem;">
            Samme tæller som på Composables-siden. Naviger frem og tilbage – state bevares!
          </p>
          <div class="state-val">{{ count }}</div>
          <div class="state-btns">
            <button class="btn btn-ghost" @click="decrement">−</button>
            <button class="btn btn-primary" @click="increment">+</button>
            <button class="btn btn-ghost" @click="reset">Reset</button>
          </div>
        </div>
        <div class="card">
          <div class="card-title">ref() – lokal</div>
          <p class="card-desc" style="margin-bottom:.75rem;">
            Lokal state – nulstilles ved navigation. Ikke SSR-hydreret.
          </p>
          <div class="state-val local">{{ localCount }}</div>
          <div class="state-btns">
            <button class="btn btn-ghost" @click="localCount--">−</button>
            <button class="btn btn-ghost" @click="localCount++">+</button>
            <button class="btn btn-ghost" @click="localCount = 0">Reset</button>
          </div>
        </div>
      </div>
    </section>

    <!-- Kode-sammenligning -->
    <section class="section">
      <h2 class="section-title">💡 Kodeforskellen</h2>
      <div class="grid grid-2">
        <CodeBlock
          label="ref() – ikke SSR-sikker"
          :code='`<span class=&quot;cmt&quot;>// Nulstilles ved SSR-hydration</span>
<span class=&quot;cmt&quot;>// Ikke delt på tværs af komponenter</span>
<span class=&quot;kw&quot;>const</span> count = <span class=&quot;fn&quot;>ref</span>(<span class=&quot;num&quot;>0</span>)

<span class=&quot;cmt&quot;>// Problem: server renderer 0,</span>
<span class=&quot;cmt&quot;>// client initialiserer også til 0,</span>
<span class=&quot;cmt&quot;>// men state er ikke synkroniseret!</span>`'
        />
        <CodeBlock
          label="useState() – SSR-sikker"
          :code='`<span class=&quot;cmt&quot;>// Nøgle identificerer state globalt</span>
<span class=&quot;cmt&quot;>// Server → serialiseres → client hydrerer</span>
<span class=&quot;kw&quot;>const</span> count = <span class=&quot;fn&quot;>useState</span>&lt;<span class=&quot;num&quot;>number</span>&gt;(
  <span class=&quot;str&quot;>\'counter\'</span>,  <span class=&quot;cmt&quot;>// unik nøgle</span>
  () => <span class=&quot;num&quot;>0</span>    <span class=&quot;cmt&quot;>// initial value factory</span>
)
<span class=&quot;cmt&quot;>// Samme state i alle komponenter! ✓</span>`'
        />
      </div>
    </section>

    <!-- Shopping cart eksempel -->
    <section class="section">
      <h2 class="section-title">🛒 Eksempel: Delt Shopping Cart</h2>
      <p style="color:var(--color-text-muted);margin-bottom:1rem;font-size:.9rem;">
        <code>useState('demo-cart')</code> – cart-data er tilgængeligt i hele appen.
      </p>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Varer</div>
          <div class="shop-items">
            <div v-for="item in shopItems" :key="item.id" class="shop-item">
              <span>{{ item.name }}</span>
              <button class="btn btn-outline" style="padding:.3rem .7rem;font-size:.8rem;" @click="addToCart(item)">
                + Tilføj
              </button>
            </div>
          </div>
        </div>
        <div class="card">
          <div class="card-title">
            Kurv
            <span class="badge badge-green">{{ totalItems }} varer</span>
          </div>
          <div v-if="cart.length === 0" style="color:var(--color-text-muted);font-size:.85rem;">
            Kurven er tom
          </div>
          <div class="cart-items">
            <div v-for="item in cart" :key="item.id" class="cart-item">
              <span class="cart-name">{{ item.name }}</span>
              <span class="cart-qty">× {{ item.qty }}</span>
              <button class="cart-remove" @click="removeFromCart(item.id)">✕</button>
            </div>
          </div>
        </div>
      </div>
      <CodeBlock
        style="margin-top:1rem;"
        label="useState med kompleks state"
        :code='`<span class=&quot;kw&quot;>const</span> cart = <span class=&quot;fn&quot;>useState</span>&lt;Array&lt;CartItem&gt;&gt;(
  <span class=&quot;str&quot;>\'demo-cart\'</span>,
  () => []   <span class=&quot;cmt&quot;>// factory funktion – kaldes kun første gang</span>
)

<span class=&quot;cmt&quot;>// Mutér direkte – er reaktiv</span>
cart.value.push({ id: <span class=&quot;num&quot;>1</span>, name: <span class=&quot;str&quot;>\'T-shirt\'</span>, qty: <span class=&quot;num&quot;>1</span> })`'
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

.state-val {
  font-size: 4rem;
  font-weight: 800;
  color: var(--color-primary);
  text-align: center;
  padding: 0.75rem 0;
  font-family: var(--font-mono);
}
.state-val.local { color: var(--color-accent); }
.state-btns { display: flex; gap: 0.5rem; justify-content: center; }

.shop-items { display: flex; flex-direction: column; gap: 0.5rem; }
.shop-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--color-border);
  font-size: 0.88rem;
}

.cart-items { display: flex; flex-direction: column; gap: 0.4rem; margin-top: 0.5rem; }
.cart-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0;
  border-bottom: 1px solid var(--color-border);
  font-size: 0.85rem;
}
.cart-name { flex: 1; }
.cart-qty  { color: var(--color-primary); font-weight: 700; font-family: var(--font-mono); min-width: 2.5rem; }
.cart-remove {
  background: none;
  border: none;
  color: var(--color-error);
  cursor: pointer;
  font-size: 0.8rem;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
}
.cart-remove:hover { background: rgba(248,113,113,0.15); }
</style>

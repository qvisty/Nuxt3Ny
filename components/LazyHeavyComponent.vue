<script setup lang="ts">
/**
 * LazyHeavyComponent.vue
 *
 * Præfikset "Lazy" i template (<LazyHeavyComponent>) betyder at Nuxt
 * splitter denne komponent ud i et separat JS-chunk der kun loades
 * når komponenten faktisk skal vises (on-demand code splitting).
 *
 * Perfekt til tunge komponenter: charts, editorer, kort, etc.
 */

// Simuler en "tung" komponent med kompleks state
const items = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  value: Math.floor(Math.random() * 1000),
  label: `Data punkt ${i + 1}`,
}))

const maxVal = Math.max(...items.map(i => i.value))
</script>

<template>
  <div class="heavy-component">
    <div class="hc-header">
      <span class="badge badge-purple">Lazy-loadet komponent</span>
      <span class="badge badge-blue">Separat JS-chunk</span>
    </div>
    <div class="chart">
      <div
        v-for="item in items"
        :key="item.id"
        class="bar"
        :style="{ height: `${(item.value / maxVal) * 100}%` }"
        :title="`${item.label}: ${item.value}`"
      />
    </div>
    <p class="hc-desc">
      Denne komponent er indlæst via <code>&lt;LazyHeavyComponent&gt;</code> –
      JavaScript-koden blev kun downloadet da du mountede den.
    </p>
  </div>
</template>

<style scoped>
.heavy-component {
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 1.25rem;
}
.hc-header { display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap; }
.chart {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 100px;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 0.75rem;
}
.bar {
  flex: 1;
  background: linear-gradient(to top, var(--color-primary), var(--color-accent));
  border-radius: 2px 2px 0 0;
  min-height: 4px;
  transition: opacity 0.15s;
}
.bar:hover { opacity: 0.7; }
.hc-desc { font-size: 0.8rem; color: var(--color-text-muted); }
code { background: var(--color-surface); padding: 0.1rem 0.3rem; border-radius: 3px; font-family: var(--font-mono); font-size: 0.78rem; }
</style>

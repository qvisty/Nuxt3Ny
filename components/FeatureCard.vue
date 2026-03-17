<script setup lang="ts">
defineProps<{
  icon: string
  title: string
  desc: string
  badge?: string
  badgeType?: 'green' | 'blue' | 'purple' | 'orange'
  to?: string
}>()
</script>

<template>
  <!--
    FeatureCard: Genbrugelig komponent (components/ auto-importeres).
    Demonstrerer: props, slots, conditional rendering, NuxtLink.
  -->
  <component
    :is="to ? 'NuxtLink' : 'div'"
    :to="to"
    class="card feature-card"
    :class="{ clickable: !!to }"
  >
    <div class="fc-header">
      <span class="fc-icon">{{ icon }}</span>
      <span v-if="badge" :class="`badge badge-${badgeType ?? 'green'}`">{{ badge }}</span>
    </div>
    <h3 class="card-title">{{ title }}</h3>
    <p class="card-desc">{{ desc }}</p>
    <div v-if="$slots.default" class="fc-slot">
      <slot />
    </div>
    <span v-if="to" class="fc-arrow">→</span>
  </component>
</template>

<style scoped>
.feature-card { display: flex; flex-direction: column; gap: 0.4rem; position: relative; }
.feature-card.clickable { text-decoration: none !important; cursor: pointer; }
.fc-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.2rem; }
.fc-icon { font-size: 1.6rem; }
.fc-slot { margin-top: 0.75rem; }
.fc-arrow {
  position: absolute;
  bottom: 1.25rem;
  right: 1.25rem;
  color: var(--color-primary);
  opacity: 0;
  transition: opacity 0.15s, transform 0.15s;
}
.feature-card.clickable:hover .fc-arrow { opacity: 1; transform: translateX(4px); }
</style>

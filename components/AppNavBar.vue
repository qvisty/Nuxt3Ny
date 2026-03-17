<script setup lang="ts">
const route = useRoute()

const groups = [
  {
    label: 'Grundlag',
    links: [
      { to: '/',              label: 'Oversigt',      icon: '⚡' },
      { to: '/routing',       label: 'Routing',       icon: '🗺️' },
      { to: '/composables',   label: 'Composables',   icon: '🔁' },
      { to: '/data-fetching', label: 'Data Fetching', icon: '📡' },
      { to: '/state',         label: 'State',         icon: '🗂️' },
    ],
  },
  {
    label: 'Server & API',
    links: [
      { to: '/server-api',      label: 'Server API',   icon: '⚙️' },
      { to: '/server-advanced', label: 'Avanceret',    icon: '🔧' },
      { to: '/realtime',        label: 'Realtime SSE', icon: '📺' },
    ],
  },
  {
    label: 'UI & App',
    links: [
      { to: '/ui-features',   label: 'UI Features', icon: '✨' },
      { to: '/layouts-demo',  label: 'Layouts',     icon: '🧩' },
      { to: '/plugins-demo',  label: 'Plugins',     icon: '🔌' },
      { to: '/app-config',    label: 'App Config',  icon: '⚙️' },
    ],
  },
  {
    label: 'Moduler',
    links: [
      { to: '/pinia-demo',     label: 'Pinia',      icon: '🍍' },
      { to: '/vueuse-demo',    label: 'VueUse',     icon: '🛠️' },
      { to: '/image-demo',     label: 'Billeder',   icon: '🖼️' },
      { to: '/cookies-storage',label: 'Cookie/Storage', icon: '🍪' },
      { to: '/advanced-fetching', label: 'Advanced Fetch', icon: '🚀' },
    ],
  },
]

// Flad liste til aktiv-tjek
const allLinks = groups.flatMap(g => g.links)

const isActive = (path: string) =>
  path === '/' ? route.path === '/' : route.path.startsWith(path)
</script>

<template>
  <nav class="navbar">
    <div class="container nav-inner">
      <NuxtLink to="/" class="nav-brand">
        <span class="brand-icon">▲</span> Nuxt<span class="brand-accent">3</span>
      </NuxtLink>

      <ul class="nav-links">
        <li v-for="link in allLinks" :key="link.to">
          <NuxtLink
            :to="link.to"
            class="nav-link"
            :class="{ active: isActive(link.to) }"
            :prefetch="true"
          >
            <span class="link-icon">{{ link.icon }}</span>
            <span class="link-label">{{ link.label }}</span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background: rgba(15, 17, 23, 0.9);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: 50;
}
.nav-inner {
  display: flex;
  align-items: center;
  gap: 1rem;
  height: 52px;
}
.nav-brand {
  font-size: 1rem;
  font-weight: 800;
  color: var(--color-text) !important;
  text-decoration: none !important;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 0.3rem;
  flex-shrink: 0;
}
.brand-icon, .brand-accent { color: var(--color-primary); }

.nav-links {
  list-style: none;
  display: flex;
  gap: 0.15rem;
  overflow-x: auto;
  scrollbar-width: none;
  flex: 1;
}
.nav-links::-webkit-scrollbar { display: none; }

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.3rem 0.55rem;
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--color-text-muted);
  text-decoration: none;
  white-space: nowrap;
  transition: all 0.15s;
}
.nav-link:hover { color: var(--color-text); background: var(--color-surface); }
.nav-link.active { color: var(--color-primary); background: rgba(0,220,130,0.1); }
.link-icon { font-size: 0.8rem; }

@media (max-width: 700px) {
  .link-label { display: none; }
  .link-icon  { font-size: 1rem; }
}
</style>

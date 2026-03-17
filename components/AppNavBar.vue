<script setup lang="ts">
// useRoute er auto-importeret fra Vue Router via Nuxt
const route = useRoute()

const links = [
  { to: '/',              label: 'Oversigt',     icon: '⚡' },
  { to: '/routing',       label: 'Routing',      icon: '🗺️' },
  { to: '/composables',   label: 'Composables',  icon: '🔁' },
  { to: '/data-fetching', label: 'Data & API',   icon: '📡' },
  { to: '/server-api',    label: 'Server API',   icon: '⚙️' },
  { to: '/state',         label: 'State',        icon: '🗂️' },
  { to: '/layouts-demo',  label: 'Layouts',      icon: '🧩' },
  { to: '/plugins-demo',  label: 'Plugins',      icon: '🔌' },
]
</script>

<template>
  <nav class="navbar">
    <div class="container nav-inner">
      <!-- NuxtLink: Nuxt's smarte <a>-tag med prefetching -->
      <NuxtLink to="/" class="nav-brand">
        <span class="brand-icon">▲</span> Nuxt<span class="brand-accent">3</span> Demo
      </NuxtLink>

      <ul class="nav-links">
        <li v-for="link in links" :key="link.to">
          <NuxtLink
            :to="link.to"
            class="nav-link"
            :class="{ active: route.path === link.to }"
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
  background: rgba(15, 17, 23, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: 50;
}

.nav-inner {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  height: 56px;
}

.nav-brand {
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--color-text) !important;
  text-decoration: none !important;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}
.brand-icon { color: var(--color-primary); }
.brand-accent { color: var(--color-primary); }

.nav-links {
  list-style: none;
  display: flex;
  gap: 0.2rem;
  overflow-x: auto;
  scrollbar-width: none;
  flex: 1;
}
.nav-links::-webkit-scrollbar { display: none; }

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.35rem 0.7rem;
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--color-text-muted);
  text-decoration: none;
  white-space: nowrap;
  transition: all 0.15s;
}
.nav-link:hover { color: var(--color-text); background: var(--color-surface); }
.nav-link.active {
  color: var(--color-primary);
  background: rgba(0,220,130,0.1);
}

.link-icon { font-size: 0.85rem; }
.link-label { }

@media (max-width: 700px) {
  .link-label { display: none; }
  .link-icon { font-size: 1.1rem; }
}
</style>

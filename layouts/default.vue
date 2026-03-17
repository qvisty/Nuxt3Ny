<template>
  <!-- Layout: default.vue bruges automatisk af alle sider medmindre andet angives -->
  <div class="layout-wrapper">
    <AppNavBar />
    <main class="main-content">
      <div class="container">
        <!-- slot: her indsættes sidens indhold -->
        <slot />
      </div>
    </main>
    <footer class="site-footer">
      <div class="container">
        <p>
          Bygget med <strong>Nuxt 3</strong> · Layout: <code>default.vue</code> ·
          <NuxtLink to="/layouts-demo">Se layouts-demo</NuxtLink>
        </p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.layout-wrapper { display: flex; flex-direction: column; min-height: 100vh; }
.main-content   { flex: 1; padding: 2.5rem 0 4rem; }
.site-footer {
  border-top: 1px solid var(--color-border);
  padding: 1rem 0;
  text-align: center;
  color: var(--color-text-dim);
  font-size: 0.85rem;
}
.site-footer strong { color: var(--color-primary); }
.site-footer code {
  background: var(--color-surface-2);
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
  font-size: 0.8rem;
}
</style>

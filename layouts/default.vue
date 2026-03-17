<template>
  <div class="layout-wrapper">
    <!--
      NuxtLoadingIndicator: Indbygget loading-bar øverst på siden.
      Vises automatisk ved navigation mellem sider.
      Kan tilpasses med color, height, duration props.
    -->
    <NuxtLoadingIndicator color="#00dc82" :height="3" />

    <!--
      NuxtRouteAnnouncer: Tilgængelighed (a11y).
      Annoncerer side-skift til screen readers.
    -->
    <NuxtRouteAnnouncer />

    <AppNavBar />

    <main class="main-content">
      <div class="container">
        <slot />
      </div>
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <span>Bygget med <strong>Nuxt 3</strong> · Layout: <code>default.vue</code></span>
        <span class="footer-links">
          <NuxtLink to="/layouts-demo">Layouts</NuxtLink>
          ·
          <NuxtLink to="/ui-features">UI Features</NuxtLink>
          ·
          <NuxtLink external to="https://nuxt.com/docs" target="_blank">Nuxt Docs ↗</NuxtLink>
        </span>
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
  color: var(--color-text-dim);
  font-size: 0.82rem;
}
.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.site-footer strong { color: var(--color-primary); }
.site-footer code {
  background: var(--color-surface-2);
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
  font-size: 0.78rem;
}
.footer-links { display: flex; gap: 0.5rem; align-items: center; }
</style>

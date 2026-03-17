<template>
  <!--
    fullscreen.vue: Et alternativt layout uden navigation.
    Aktiveres med definePageMeta({ layout: 'fullscreen' }).
  -->
  <div class="fullscreen-layout">
    <div class="fs-badge">Layout: fullscreen.vue</div>
    <slot />
  </div>
</template>

<style scoped>
.fullscreen-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  position: relative;
  background: radial-gradient(ellipse at top, #1a1d27 0%, #0f1117 70%);
}

.fs-badge {
  position: fixed;
  top: 1rem;
  right: 1rem;
  background: var(--color-secondary);
  color: white;
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.3rem 0.8rem;
  border-radius: 999px;
  letter-spacing: 0.05em;
  z-index: 99;
}
</style>

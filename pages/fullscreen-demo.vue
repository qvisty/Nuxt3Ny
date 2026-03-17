<script setup lang="ts">
definePageMeta({
  layout: 'fullscreen',
})

useHead({ title: 'Nuxt 3 Demo – Fullscreen Layout' })
</script>

<template>
  <div style="text-align:center;max-width:600px;">
    <div style="font-size:4rem;margin-bottom:1rem;">🖥️</div>
    <h1 class="page-title">Fullscreen Layout</h1>
    <p style="color:var(--color-text-muted);margin-bottom:2rem;font-size:1.1rem;">
      Denne side bruger <code style="background:var(--color-surface-2);padding:.1rem .4rem;border-radius:4px;font-family:var(--font-mono)">layouts/fullscreen.vue</code>
      aktiveret med <code style="background:var(--color-surface-2);padding:.1rem .4rem;border-radius:4px;font-family:var(--font-mono)">definePageMeta({ layout: 'fullscreen' })</code>
    </p>
    <CodeBlock
      label="pages/fullscreen-demo.vue"
      :code='`<span class=&quot;fn&quot;>definePageMeta</span>({
  layout: <span class=&quot;str&quot;>\'fullscreen\'</span>
})`'
    />
    <div style="margin-top:2rem;">
      <NuxtLink to="/layouts-demo" class="btn btn-primary">← Tilbage til Layouts</NuxtLink>
    </div>
  </div>
</template>

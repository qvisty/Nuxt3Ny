<script setup lang="ts">
/**
 * Catch-all rute: pages/[...slug].vue
 * Matcher enhver URL der ikke er matchet af en anden side.
 * slug er et array af URL-segmenter.
 */
const route = useRoute()
const slug  = computed(() => route.params.slug as string[])

useHead({ title: `${slug.value.join('/') || '?'} – Nuxt 3 Demo` })
</script>

<template>
  <div style="text-align:center;padding:3rem 0;">
    <div style="font-size:5rem;margin-bottom:1rem;">🌐</div>
    <h1 class="page-title">[...slug] Catch-all Rute</h1>
    <p class="page-subtitle">
      Denne side fanger alle URL'er der ikke matcher andre filer i <code>pages/</code>.
    </p>

    <div class="card" style="max-width:500px;margin:0 auto 2rem;text-align:left;">
      <div class="card-title">Aktuel URL</div>
      <div class="result-box">
        <div><span style="color:var(--color-accent)">route.path:</span> {{ route.path }}</div>
        <div><span style="color:var(--color-accent)">slug:</span> {{ JSON.stringify(slug) }}</div>
      </div>
    </div>

    <CodeBlock
      style="max-width:500px;margin:0 auto 2rem;text-align:left;"
      label="pages/[...slug].vue"
      :code='`<span class=&quot;cmt&quot;>// Matcher: /catch-all/foo/bar/baz</span>
<span class=&quot;kw&quot;>const</span> route = <span class=&quot;fn&quot;>useRoute</span>()
<span class=&quot;cmt&quot;>// route.params.slug = [\'foo\', \'bar\', \'baz\']</span>
<span class=&quot;kw&quot;>const</span> slug = route.params.slug`'
    />

    <div style="display:flex;gap:.5rem;justify-content:center;flex-wrap:wrap;margin-bottom:1.5rem;">
      <NuxtLink to="/catch-all/eksempel" class="btn btn-ghost">catch-all/eksempel</NuxtLink>
      <NuxtLink to="/catch-all/a/b/c" class="btn btn-ghost">catch-all/a/b/c</NuxtLink>
      <NuxtLink to="/denne-side-eksisterer-ikke" class="btn btn-ghost">random URL</NuxtLink>
    </div>

    <NuxtLink to="/" class="btn btn-primary">← Hjem</NuxtLink>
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
</style>

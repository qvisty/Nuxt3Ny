<script setup lang="ts">
/**
 * Dynamisk rute: pages/posts/[id].vue
 * URL-parametret [id] tilgås via useRoute().params.id
 */
const route = useRoute()
const id    = computed(() => route.params.id)

const { data, error } = await useFetch(() => `/api/posts/${id.value}`)

useHead(() => ({
  title: data.value?.post?.title
    ? `${data.value.post.title} – Nuxt 3 Demo`
    : 'Post ikke fundet',
}))
</script>

<template>
  <div>
    <!-- Error state -->
    <div v-if="error" class="card" style="border-color:var(--color-error);text-align:center;padding:3rem;">
      <div style="font-size:3rem;">⚠️</div>
      <h2 style="color:var(--color-error);">Post #{{ id }} ikke fundet</h2>
      <p class="card-desc" style="margin:0.5rem 0 1.5rem;">
        Server svarede med 404 – <code>createError({ statusCode: 404 })</code>
      </p>
      <NuxtLink to="/posts" class="btn btn-outline">← Alle posts</NuxtLink>
    </div>

    <!-- Success state -->
    <div v-else-if="data">
      <NuxtLink to="/posts" style="color:var(--color-text-muted);font-size:.85rem;">← Alle posts</NuxtLink>

      <div style="margin: 1.5rem 0 0.5rem;">
        <span class="badge badge-green">Post #{{ data.post.id }}</span>
        <span class="badge badge-blue" style="margin-left:.5rem;">{{ data.post.author }}</span>
      </div>

      <h1 style="font-size:clamp(1.5rem,4vw,2.5rem);margin-bottom:.5rem;">{{ data.post.title }}</h1>
      <p style="color:var(--color-text-muted);margin-bottom:2rem;">{{ data.post.date }}</p>

      <div class="card" style="margin-bottom:1.5rem;">
        <p>{{ data.post.body }}</p>
        <div style="margin-top:1rem;display:flex;gap:.4rem;flex-wrap:wrap;">
          <span v-for="tag in data.post.tags" :key="tag" class="pill">{{ tag }}</span>
        </div>
      </div>

      <CodeBlock
        label="Dynamisk route: pages/posts/[id].vue"
        :code='`<span class=&quot;kw&quot;>const</span> route = <span class=&quot;fn&quot;>useRoute</span>()
<span class=&quot;cmt&quot;>// URL-param tilgås som route.params.id</span>
<span class=&quot;kw&quot;>const</span> { data } = <span class=&quot;kw&quot;>await</span> <span class=&quot;fn&quot;>useFetch</span>(
  () => \`/api/posts/\${route.params.id}\`
  <span class=&quot;cmt&quot;>// Reactive URL: refetcher ved param-ændring</span>
)`'
      />

      <div style="margin-top:1rem;display:flex;gap:.5rem;flex-wrap:wrap;">
        <NuxtLink v-for="n in 4" :key="n" :to="`/posts/${n}`" class="btn btn-ghost">
          Post #{{ n }}
        </NuxtLink>
        <NuxtLink to="/posts/99" class="btn btn-ghost" style="border-color:var(--color-error);color:var(--color-error)">
          Post #99 (404)
        </NuxtLink>
      </div>
    </div>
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

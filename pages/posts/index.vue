<script setup lang="ts">
useHead({ title: 'Nuxt 3 Demo – Posts' })

const { data } = await useFetch('/api/posts')
</script>

<template>
  <div>
    <h1 class="page-title">Posts</h1>
    <p class="page-subtitle">
      Nested route: <code>pages/posts/index.vue</code> → <code>/posts</code>
    </p>
    <div class="grid grid-2">
      <NuxtLink
        v-for="post in data?.posts"
        :key="post.id"
        :to="`/posts/${post.id}`"
        class="card"
        style="text-decoration:none;"
      >
        <div class="card-title">{{ post.title }}</div>
        <p class="card-desc">{{ post.author }} · {{ post.date }} · {{ post.views }} visninger</p>
        <span style="color:var(--color-primary);font-size:.85rem;margin-top:.5rem;">Læs mere →</span>
      </NuxtLink>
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

<script setup lang="ts">
const props = defineProps<{
  error: {
    statusCode: number
    statusMessage: string
    message: string
  }
}>()

useHead({ title: `${props.error.statusCode} – Nuxt 3 Demo` })

const handleError = () => clearError({ redirect: '/' })
</script>

<template>
  <!--
    error.vue: Nuxt 3's globale fejlside.
    Vises ved uhåndterede fejl og createError() kast.
  -->
  <NuxtLayout>
    <div style="text-align:center;padding:4rem 0;">
      <div style="font-size:5rem;margin-bottom:1rem;">
        {{ error.statusCode === 404 ? '🔍' : '⚠️' }}
      </div>
      <h1 class="page-title">{{ error.statusCode }}</h1>
      <p style="color:var(--color-text-muted);font-size:1.1rem;margin-bottom:2rem;">
        {{ error.statusMessage || error.message }}
      </p>
      <div style="margin-bottom:1.5rem;">
        <code style="background:var(--color-surface-2);padding:.25rem .75rem;border-radius:4px;font-family:var(--font-mono);font-size:.85rem;">
          error.vue – Nuxt 3 global fejlside
        </code>
      </div>
      <div style="display:flex;gap:.75rem;justify-content:center;flex-wrap:wrap;">
        <button class="btn btn-primary" @click="handleError">← Gå til forsiden</button>
        <NuxtLink to="/server-api" class="btn btn-outline">Se Server API</NuxtLink>
      </div>
    </div>
  </NuxtLayout>
</template>

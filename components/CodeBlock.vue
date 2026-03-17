<script setup lang="ts">
defineProps<{
  label?: string
  code: string
  lang?: string
}>()
</script>

<template>
  <div class="code-wrapper">
    <div v-if="label" class="code-label">{{ label }}</div>
    <div class="code-block" :class="{ 'has-label': label }">
      <!-- v-html bruges her kun til præ-formateret dokumentationskode -->
      <pre v-html="code" />
    </div>
  </div>
</template>

<style scoped>
.code-wrapper { display: flex; flex-direction: column; }
.code-block.has-label { border-top-left-radius: 0; }
</style>

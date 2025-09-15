<script setup>
import ThemeSwitch from './ThemeSwitch.vue';
import { ref } from 'vue';
const q = ref('');
const emit = defineEmits(['search']);
function onSubmit(e) {
  e.preventDefault();
  emit('search', q.value.trim());
}
</script>

<template>
  <header class="header">
    <div class="container header-inner">
      <a class="brand" href="/">
        <img src="/vite.svg" alt="logo" />
        <span>Portal Notícias</span>
      </a>
      <form class="search" @submit="onSubmit" role="search">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m21.53 20.47l-4.65-4.65A7.94 7.94 0 0 0 18 10a8 8 0 1 0-8 8a7.94 7.94 0 0 0 5.82-2.12l4.65 4.65zM4 10a6 6 0 1 1 6 6a6 6 0 0 1-6-6"/></svg>
        <input v-model="q" placeholder="Buscar notícias..." aria-label="Buscar"/>
      </form>
      <ThemeSwitch />
    </div>
  </header>
</template>

<style scoped>
</style>

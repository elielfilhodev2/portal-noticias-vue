<script setup>
import { ref } from 'vue';
import TopBar from './components/TopBar.vue';
import HomeView from './views/HomeView.vue';
import FooterBar from './components/FooterBar.vue';

const searchTerm = ref('');
function onSearch(q) {
  searchTerm.value = q;
}
</script>

<template>
  <TopBar @search="onSearch" />
  <main style="min-height:60vh;">
    <HomeView :externalQuery="searchTerm" />
  </main>
  <FooterBar />
</template>

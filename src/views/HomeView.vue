<script setup>
import { ref, computed } from 'vue';
import { articles as seed, categories } from '../data/articles';
import ArticleCard from '../components/ArticleCard.vue';

const selected = ref('Todas');
const q = ref('');
const allCategories = ['Todas', ...categories];

const filtered = computed(() => {
  const term = q.value.toLowerCase();
  return seed.filter(a => {
    const matchCat = selected.value === 'Todas' || a.category === selected.value;
    const matchQ = !term || [a.title, a.excerpt, a.category, a.author].some(v => v.toLowerCase().includes(term));
    return matchCat && matchQ;
  });
});

function setQuery(term) { q.value = term; }
</script>

<template>
  <section class="container" style="padding:18px 0 10px;">
    <!-- HERO -->
    <div class="hero">
      <div class="hero-main card">
        <img src="https://images.unsplash.com/photo-1522199710521-72d69614c702?q=80&w=1600&auto=format&fit=crop" alt="Destaque">
      </div>
      <div class="hero-side">
        <div class="card" style="padding:16px;">
          <h2 style="margin:0 0 10px;">Categorias</h2>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button
              v-for="cat in allCategories"
              :key="cat"
              class="category-chip"
              :style="{ borderColor: selected===cat ? 'var(--primary)' : 'var(--border)', color: selected===cat ? 'var(--primary)' : 'inherit' }"
              @click="selected = cat"
            >
              {{ cat }}
            </button>
          </div>
        </div>
        <div class="card" style="padding:16px;">
          <h2 style="margin:0 0 10px;">Trending</h2>
          <ul style="list-style:none;padding:0;margin:0;display:grid;gap:10px;">
            <li v-for="t in seed.slice(0,4)" :key="t.id">
              <a href="#" style="display:flex;gap:10px;align-items:center;">
                <img :src="t.cover" :alt="t.title" style="width:56px;height:40px;object-fit:cover;border-radius:6px;">
                <span style="font-size:14px;line-height:1.2;">{{ t.title }}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- FEED -->
    <div style="display:flex;align-items:center;justify-content:space-between;margin:18px 0 10px;">
      <h2 style="margin:0;">Últimas</h2>
      <input
        class="category-chip"
        style="padding:8px 12px;width:240px;max-width:50vw;background:var(--bg-soft);"
        placeholder="Filtrar no feed…"
        v-model="q"
      />
    </div>

    <div class="cards">
      <ArticleCard v-for="a in filtered" :key="a.id" :article="a" />
    </div>
  </section>
</template>

<style scoped>
</style>

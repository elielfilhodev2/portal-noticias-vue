<script setup>
defineProps({
  article: { type: Object, required: true }
});
</script>

<template>
  <article class="card" style="overflow:hidden;">
    <img :src="article.cover" :alt="article.title" style="width:100%; height:160px; object-fit:cover;">
    <div style="padding:14px 14px 18px;">
      <div class="category-chip">{{ article.category }}</div>
      <h3 style="margin:10px 0 6px; line-height:1.2;">{{ article.title }}</h3>
      <p style="margin:0; color:var(--muted); font-size:14px;">{{ article.excerpt }}</p>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px; color:var(--muted); font-size:12px;">
        <span>{{ article.author }}</span>
        <time :datetime="article.date">{{ new Date(article.date).toLocaleDateString() }}</time>
      </div>
    </div>
  </article>
</template>

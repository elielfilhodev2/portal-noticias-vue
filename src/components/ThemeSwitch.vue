<script setup>
import { useTheme } from '../composables/useTheme';
const { theme, toggle } = useTheme();
</script>

<template>
  <button
    class="card"
    @click="toggle"
    :aria-pressed="theme === 'dark'"
    aria-label="Alternar tema claro/escuro"
    style="display:flex;align-items:center;gap:10px;padding:8px 12px;background:var(--bg-soft);"
  >
    <span style="font-size:14px;">{{ theme === 'dark' ? 'Escuro' : 'Claro' }}</span>
    <div style="width:36px;height:20px;border-radius:12px;border:1px solid var(--border);position:relative;background:var(--card);">
      <div :style="{
        position: 'absolute', top:'50%', transform:'translateY(-50%)',
        left: theme==='dark' ? '18px':'2px',
        width:'16px', height:'16px', borderRadius:'50%',
        background:'var(--primary)', transition:'left .2s ease'
      }"/>
    </div>
  </button>
</template>

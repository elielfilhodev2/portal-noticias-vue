import { ref, watchEffect } from 'vue';

const THEME_KEY = 'portal-theme';
const theme = ref('light');

(function bootstrap() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'dark' || saved === 'light') {
    theme.value = saved;
  } else {
    // preferência do SO
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    theme.value = prefersDark ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', theme.value);
})();

watchEffect(() => {
  document.documentElement.setAttribute('data-theme', theme.value);
  localStorage.setItem(THEME_KEY, theme.value);
});

export function useTheme() {
  const toggle = () => { theme.value = theme.value === 'dark' ? 'light' : 'dark'; };
  const set = (val) => { theme.value = val; };
  return { theme, toggle, set };
}

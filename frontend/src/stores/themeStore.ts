import { defineStore } from 'pinia';
import { ref, watch } from 'vue';

/**
 * ThemeStore
 *
 * Pinia store for theme (dark/light mode) management.
 * Persists theme preference to localStorage.
 */
export const useThemeStore = defineStore('theme', () => {
  // State: 'light' or 'dark'
  const isDark = ref<boolean>(false);

  /**
   * Initialize theme from localStorage or system preference
   */
  function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      isDark.value = savedTheme === 'dark';
    } else {
      // Check system preference
      isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    applyTheme();
  }

  /**
   * Apply theme to document
   */
  function applyTheme() {
    if (isDark.value) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  /**
   * Toggle between dark and light mode
   */
  function toggleTheme() {
    isDark.value = !isDark.value;
    localStorage.setItem('theme', isDark.value ? 'dark' : 'light');
    applyTheme();
  }

  /**
   * Set specific theme
   */
  function setTheme(dark: boolean) {
    isDark.value = dark;
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    applyTheme();
  }

  // Watch for changes and persist
  watch(isDark, () => {
    applyTheme();
  });

  return {
    isDark,
    initTheme,
    toggleTheme,
    setTheme,
  };
});

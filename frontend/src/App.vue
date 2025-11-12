<script setup lang="ts">
import { onMounted } from 'vue';
import { useTodos } from './composables/useTodos';
import { useThemeStore } from './stores/themeStore';
import TodoForm from './components/TodoForm.vue';
import TodoList from './components/TodoList.vue';
import FilterButtons from './components/FilterButtons.vue';
import ErrorMessage from './components/ErrorMessage.vue';
import ThemeToggle from './components/ThemeToggle.vue';

// Access todo store via composable
const { error, fetchTodos, clearError } = useTodos();

// Access theme store
const themeStore = useThemeStore();

// Initialize on component mount
onMounted(() => {
  themeStore.initTheme();
  fetchTodos();
});
</script>

<template>
  <div class="min-h-screen bg-gray-100 dark:bg-gray-900 py-8 px-4 transition-colors">
    <!-- Theme Toggle Button -->
    <ThemeToggle />

    <div class="max-w-3xl mx-auto">
      <!-- Header -->
      <header class="mb-8 text-center">
        <h1 class="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">Todo アプリ</h1>
        <p class="text-gray-600 dark:text-gray-400">シンプルなタスク管理アプリケーション</p>
      </header>

      <!-- Error Display -->
      <ErrorMessage v-if="error" :message="error" @close="clearError" />

      <!-- Todo Form -->
      <TodoForm />

      <!-- Filter Buttons -->
      <FilterButtons />

      <!-- Todo List -->
      <TodoList />
    </div>
  </div>
</template>

<style scoped>
/* Additional custom styles can be added here */
</style>

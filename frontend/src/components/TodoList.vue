<script setup lang="ts">
import { useTodos } from '../composables/useTodos';
import TodoItem from './TodoItem.vue';

// Access todo store state
const { filteredTodos, loading, incompleteTodosCount } = useTodos();
</script>

<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors">
    <!-- Header with incomplete count -->
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-semibold text-gray-800 dark:text-gray-100">Todoリスト</h2>
      <span class="text-sm text-gray-600 dark:text-gray-400">
        未完了: {{ incompleteTodosCount }}件
      </span>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="text-center py-8">
      <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 dark:border-blue-400"></div>
      <p class="text-gray-600 dark:text-gray-400 mt-2">読み込み中...</p>
    </div>

    <!-- Empty State -->
    <div v-else-if="filteredTodos.length === 0" class="text-center py-8">
      <p class="text-gray-500 dark:text-gray-400">Todoがありません</p>
    </div>

    <!-- Todo List -->
    <div v-else class="space-y-2">
      <TodoItem
        v-for="todo in filteredTodos"
        :key="todo.id"
        :todo="todo"
      />
    </div>
  </div>
</template>

<style scoped>
/* Additional custom styles can be added here */
</style>

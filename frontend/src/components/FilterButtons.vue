<script setup lang="ts">
import { useTodos } from '../composables/useTodos';
import type { TodoFilter } from '../types/todo';

// Access todo store state and actions
const { filter, setFilter } = useTodos();

/**
 * Handle filter button click
 */
function handleFilterChange(newFilter: TodoFilter) {
  setFilter(newFilter);
}

/**
 * Get button CSS classes based on active state
 */
function getButtonClasses(filterValue: TodoFilter) {
  const baseClasses = 'px-4 py-2 font-medium rounded-lg transition-colors';
  const activeClasses = 'bg-blue-500 dark:bg-blue-600 text-white';
  const inactiveClasses = 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600';

  return `${baseClasses} ${filter.value === filterValue ? activeClasses : inactiveClasses}`;
}
</script>

<template>
  <div class="flex items-center gap-2 mb-6">
    <span class="text-sm text-gray-600 dark:text-gray-400 mr-2">表示:</span>

    <!-- All Button -->
    <button
      :class="getButtonClasses('all')"
      @click="handleFilterChange('all')"
    >
      すべて
    </button>

    <!-- Incomplete Button -->
    <button
      :class="getButtonClasses('incomplete')"
      @click="handleFilterChange('incomplete')"
    >
      未完了
    </button>

    <!-- Completed Button -->
    <button
      :class="getButtonClasses('completed')"
      @click="handleFilterChange('completed')"
    >
      完了済み
    </button>
  </div>
</template>

<style scoped>
/* Additional custom styles can be added here */
</style>

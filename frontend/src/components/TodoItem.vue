<script setup lang="ts">
import { computed } from 'vue';
import { useTodos } from '../composables/useTodos';
import type { Todo } from '../types/todo';

// Props
const props = defineProps<{
  todo: Todo;
}>();

// Access todo store actions
const { toggleComplete, deleteTodo } = useTodos();

// Computed styles for completed state
const itemClasses = computed(() => ({
  'opacity-60': props.todo.completed,
}));

const titleClasses = computed(() => ({
  'line-through text-gray-500 dark:text-gray-400': props.todo.completed,
  'text-gray-800 dark:text-gray-100': !props.todo.completed,
}));

/**
 * Handle checkbox toggle
 */
async function handleToggle() {
  try {
    await toggleComplete(props.todo.id, !props.todo.completed);
  } catch (error) {
    // Error handling is done in the store
    console.error('Failed to toggle todo:', error);
  }
}

/**
 * Handle todo deletion with confirmation
 */
async function handleDelete() {
  if (!confirm('このTodoを削除してもよろしいですか？')) {
    return;
  }

  try {
    await deleteTodo(props.todo.id);
  } catch (error) {
    // Error handling is done in the store
    console.error('Failed to delete todo:', error);
  }
}
</script>

<template>
  <div
    class="flex items-start gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
    :class="itemClasses"
  >
    <!-- Checkbox -->
    <input
      type="checkbox"
      :checked="todo.completed"
      @change="handleToggle"
      class="mt-1 h-5 w-5 text-blue-500 dark:text-blue-400 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
    />

    <!-- Todo Content -->
    <div class="flex-1 min-w-0">
      <h3 class="font-medium break-words" :class="titleClasses">
        {{ todo.title }}
      </h3>
      <p v-if="todo.memo" class="text-sm text-gray-600 dark:text-gray-400 mt-1 break-words">
        {{ todo.memo }}
      </p>
      <p class="text-xs text-gray-400 dark:text-gray-500 mt-2">
        作成日: {{ new Date(todo.createdAt).toLocaleString('ja-JP') }}
      </p>
    </div>

    <!-- Delete Button -->
    <button
      @click="handleDelete"
      class="flex-shrink-0 text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-medium text-sm px-3 py-1 rounded hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
      aria-label="削除"
    >
      削除
    </button>
  </div>
</template>

<style scoped>
/* Additional custom styles can be added here */
</style>

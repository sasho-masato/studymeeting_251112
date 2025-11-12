<script setup lang="ts">
import { ref, computed } from 'vue';
import { useTodos } from '../composables/useTodos';

// Local state for form inputs
const title = ref('');
const memo = ref('');
const submitting = ref(false);

// Access todo store actions
const { createTodo } = useTodos();

// Validation: title must not be empty and max 100 characters
const isValid = computed(() => {
  return title.value.trim().length > 0 && title.value.length <= 100;
});

/**
 * Handle form submission
 * Creates a new todo and resets the form
 */
async function handleSubmit() {
  if (!isValid.value) return;

  submitting.value = true;

  try {
    await createTodo({
      title: title.value.trim(),
      memo: memo.value.trim() || null,
    });

    // Reset form on success
    title.value = '';
    memo.value = '';
  } catch (error) {
    // Error handling is done in the store
    console.error('Failed to create todo:', error);
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6 transition-colors">
    <h2 class="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">新しいTodoを作成</h2>

    <form @submit.prevent="handleSubmit">
      <!-- Title Input -->
      <div class="mb-4">
        <label for="title" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          タイトル <span class="text-red-500 dark:text-red-400">*</span>
        </label>
        <input
          id="title"
          v-model="title"
          type="text"
          placeholder="例: 牛乳を買う"
          maxlength="100"
          class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          :disabled="submitting"
        />
        <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">{{ title.length }} / 100 文字</p>
      </div>

      <!-- Memo Input -->
      <div class="mb-4">
        <label for="memo" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          メモ (任意)
        </label>
        <textarea
          id="memo"
          v-model="memo"
          placeholder="例: スーパーで低脂肪牛乳を購入"
          rows="3"
          class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-colors"
          :disabled="submitting"
        />
      </div>

      <!-- Submit Button -->
      <button
        type="submit"
        :disabled="!isValid || submitting"
        class="w-full bg-blue-500 dark:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
      >
        {{ submitting ? '作成中...' : 'Todoを追加' }}
      </button>
    </form>
  </div>
</template>

<style scoped>
/* Additional custom styles can be added here */
</style>

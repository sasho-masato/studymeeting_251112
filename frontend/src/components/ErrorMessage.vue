<script setup lang="ts">
// Props
defineProps<{
  message: string;
}>();

// Emits
const emit = defineEmits<{
  close: [];
}>();

/**
 * Handle close button click
 */
function handleClose() {
  emit('close');
}
</script>

<template>
  <div
    class="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 dark:border-red-400 p-4 mb-6 rounded-r-lg transition-colors"
    role="alert"
  >
    <div class="flex items-start justify-between">
      <div class="flex items-start">
        <!-- Error Icon -->
        <svg
          class="h-5 w-5 text-red-500 dark:text-red-400 mt-0.5 mr-3 flex-shrink-0"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
            clip-rule="evenodd"
          />
        </svg>

        <!-- Error Message -->
        <div>
          <h3 class="text-sm font-semibold text-red-800 dark:text-red-200">エラー</h3>
          <p class="text-sm text-red-700 dark:text-red-300 mt-1">{{ message }}</p>
        </div>
      </div>

      <!-- Close Button -->
      <button
        @click="handleClose"
        class="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 ml-4 flex-shrink-0"
        aria-label="閉じる"
      >
        <svg
          class="h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
            clip-rule="evenodd"
          />
        </svg>
      </button>
    </div>
  </div>
</template>

<style scoped>
/* Additional custom styles can be added here */
</style>

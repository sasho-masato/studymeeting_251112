import { storeToRefs } from 'pinia';
import { useTodoStore } from '../stores/todoStore';

/**
 * Composable for accessing Todo store
 *
 * Provides reactive refs to store state and actions.
 * Use this composable in components instead of directly accessing the store.
 *
 * @returns Object containing reactive store state and actions
 */
export function useTodos() {
  const todoStore = useTodoStore();

  // Convert store state to refs for reactivity
  const {
    todos,
    loading,
    error,
    filter,
    filteredTodos,
    incompleteTodosCount,
  } = storeToRefs(todoStore);

  // Return both state refs and actions
  return {
    // State (reactive refs)
    todos,
    loading,
    error,
    filter,
    filteredTodos,
    incompleteTodosCount,
    // Actions (methods)
    fetchTodos: todoStore.fetchTodos,
    createTodo: todoStore.createTodo,
    updateTodo: todoStore.updateTodo,
    deleteTodo: todoStore.deleteTodo,
    toggleComplete: todoStore.toggleComplete,
    setFilter: todoStore.setFilter,
    clearError: todoStore.clearError,
  };
}

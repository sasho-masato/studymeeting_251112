import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Todo, CreateTodoRequest, UpdateTodoRequest, TodoFilter } from '../types/todo';
import * as todoService from '../services/todoService';
import { extractErrorMessage } from '../services/api';

/**
 * TodoStore
 *
 * Pinia store for Todo state management.
 * Handles todos list, loading states, errors, and filtering.
 */
export const useTodoStore = defineStore('todo', () => {
  // State
  const todos = ref<Todo[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);
  const filter = ref<TodoFilter>('all');

  // Computed
  /**
   * Get filtered todos based on current filter setting
   */
  const filteredTodos = computed(() => {
    if (filter.value === 'completed') {
      return todos.value.filter((todo) => todo.completed);
    }
    if (filter.value === 'incomplete') {
      return todos.value.filter((todo) => !todo.completed);
    }
    return todos.value;
  });

  /**
   * Count of incomplete todos
   */
  const incompleteTodosCount = computed(() => {
    return todos.value.filter((todo) => !todo.completed).length;
  });

  // Actions
  /**
   * Fetch all todos from API
   */
  async function fetchTodos() {
    loading.value = true;
    error.value = null;

    try {
      todos.value = await todoService.getAll();
    } catch (err) {
      error.value = extractErrorMessage(err);
      console.error('Failed to fetch todos:', err);
    } finally {
      loading.value = false;
    }
  }

  /**
   * Create a new todo
   *
   * @param data - Todo creation data
   */
  async function createTodo(data: CreateTodoRequest) {
    loading.value = true;
    error.value = null;

    try {
      const newTodo = await todoService.create(data);
      todos.value.unshift(newTodo); // Add to beginning of list
    } catch (err) {
      error.value = extractErrorMessage(err);
      console.error('Failed to create todo:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Update an existing todo
   *
   * @param id - Todo ID
   * @param data - Todo update data
   */
  async function updateTodo(id: number, data: UpdateTodoRequest) {
    loading.value = true;
    error.value = null;

    try {
      const updatedTodo = await todoService.update(id, data);
      const index = todos.value.findIndex((todo) => todo.id === id);
      if (index !== -1) {
        todos.value[index] = updatedTodo;
      }
    } catch (err) {
      error.value = extractErrorMessage(err);
      console.error('Failed to update todo:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Delete a todo
   *
   * @param id - Todo ID
   */
  async function deleteTodo(id: number) {
    loading.value = true;
    error.value = null;

    try {
      await todoService.deleteTodo(id);
      todos.value = todos.value.filter((todo) => todo.id !== id);
    } catch (err) {
      error.value = extractErrorMessage(err);
      console.error('Failed to delete todo:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Toggle todo completion status
   *
   * @param id - Todo ID
   * @param completed - New completion status
   */
  async function toggleComplete(id: number, completed: boolean) {
    error.value = null;

    try {
      const updatedTodo = await todoService.toggleComplete(id, completed);
      const index = todos.value.findIndex((todo) => todo.id === id);
      if (index !== -1) {
        todos.value[index] = updatedTodo;
      }
    } catch (err) {
      error.value = extractErrorMessage(err);
      console.error('Failed to toggle todo:', err);
      throw err;
    }
  }

  /**
   * Set the current filter
   *
   * @param newFilter - New filter value
   */
  function setFilter(newFilter: TodoFilter) {
    filter.value = newFilter;
  }

  /**
   * Clear error message
   */
  function clearError() {
    error.value = null;
  }

  return {
    // State
    todos,
    loading,
    error,
    filter,
    // Computed
    filteredTodos,
    incompleteTodosCount,
    // Actions
    fetchTodos,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleComplete,
    setFilter,
    clearError,
  };
});

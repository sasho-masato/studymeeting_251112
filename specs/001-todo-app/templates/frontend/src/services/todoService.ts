import api from './api';
import type {
  Todo,
  CreateTodoRequest,
  UpdateTodoRequest,
  ApiResponse,
  TodoFilter,
} from '../types/todo';

/**
 * TodoService
 *
 * Service layer for Todo API communication.
 * Handles all HTTP requests for Todo CRUD operations.
 */

/**
 * Get all todos with optional filtering
 *
 * @param filter - Filter type: 'all', 'completed', or 'incomplete'
 * @returns Promise resolving to array of todos
 */
export async function getAll(filter: TodoFilter = 'all'): Promise<Todo[]> {
  const params = filter !== 'all' ? { filter } : {};
  const response = await api.get<{ data: Todo[] }>('/todos', { params });
  return response.data.data;
}

/**
 * Get a single todo by ID
 *
 * @param id - Todo ID
 * @returns Promise resolving to todo object
 */
export async function getById(id: number): Promise<Todo> {
  const response = await api.get<ApiResponse<Todo>>(`/todos/${id}`);
  return response.data.data;
}

/**
 * Create a new todo
 *
 * @param data - Todo creation data
 * @returns Promise resolving to created todo
 */
export async function create(data: CreateTodoRequest): Promise<Todo> {
  const response = await api.post<ApiResponse<Todo>>('/todos', data);
  return response.data.data;
}

/**
 * Update an existing todo
 *
 * @param id - Todo ID
 * @param data - Todo update data
 * @returns Promise resolving to updated todo
 */
export async function update(id: number, data: UpdateTodoRequest): Promise<Todo> {
  const response = await api.patch<ApiResponse<Todo>>(`/todos/${id}`, data);
  return response.data.data;
}

/**
 * Delete a todo
 *
 * @param id - Todo ID
 * @returns Promise resolving when deletion completes
 */
export async function deleteTodo(id: number): Promise<void> {
  await api.delete(`/todos/${id}`);
}

/**
 * Toggle todo completion status
 *
 * @param id - Todo ID
 * @param completed - New completion status
 * @returns Promise resolving to updated todo
 */
export async function toggleComplete(id: number, completed: boolean): Promise<Todo> {
  return update(id, { completed });
}

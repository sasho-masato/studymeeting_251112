import axios, { AxiosError } from 'axios';
import type { ApiErrorResponse } from '../types/todo';

/**
 * Axios instance configured for API communication
 * Base configuration for all API requests with CSRF token support
 */
const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  withCredentials: true,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

/**
 * Get CSRF token from Laravel Sanctum
 * Must be called before making state-changing requests (POST, PUT, DELETE)
 */
export async function getCsrfToken(): Promise<void> {
  await axios.get('http://localhost:8000/sanctum/csrf-cookie', {
    withCredentials: true,
  });
}

/**
 * Extract user-friendly error message from API error response
 *
 * @param error - Error object from Axios or other sources
 * @returns User-friendly error message in Japanese
 */
export function extractErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiErrorResponse>;

    // Use API error message if available
    if (axiosError.response?.data?.message) {
      return axiosError.response.data.message;
    }

    // Handle network errors
    if (axiosError.message === 'Network Error') {
      return 'ネットワークに接続できません。接続を確認してください。';
    }

    // Handle timeout errors
    if (axiosError.code === 'ECONNABORTED') {
      return 'リクエストがタイムアウトしました。';
    }

    // Generic server error
    return 'サーバーエラーが発生しました。';
  }

  // Unknown error
  return '予期しないエラーが発生しました。';
}

export default api;

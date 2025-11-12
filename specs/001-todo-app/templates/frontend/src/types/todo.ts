/**
 * Todo アイテムの型定義
 */
export interface Todo {
  /** 一意識別子 */
  id: number;
  /** Todo のタイトル (必須、最大100文字) */
  title: string;
  /** Todo のメモ (任意) */
  memo: string | null;
  /** 完了状態 (true: 完了, false: 未完了) */
  completed: boolean;
  /** 作成日時 (ISO 8601 形式) */
  createdAt: string;
  /** 更新日時 (ISO 8601 形式) */
  updatedAt: string;
}

/**
 * Todo 作成時のリクエストボディ
 */
export interface CreateTodoRequest {
  /** Todo のタイトル */
  title: string;
  /** Todo のメモ (任意) */
  memo?: string | null;
}

/**
 * Todo 更新時のリクエストボディ
 */
export interface UpdateTodoRequest {
  /** Todo のタイトル (任意) */
  title?: string;
  /** Todo のメモ (任意) */
  memo?: string | null;
  /** 完了状態 (任意) */
  completed?: boolean;
}

/**
 * API レスポンスの共通型
 */
export interface ApiResponse<T> {
  /** レスポンスデータ */
  data: T;
  /** 成功メッセージ (任意) */
  message?: string;
}

/**
 * API エラーレスポンスの型
 */
export interface ApiErrorResponse {
  /** エラーメッセージ */
  message: string;
  /** バリデーションエラー詳細 (任意) */
  errors?: Record<string, string[]>;
}

/**
 * Todo フィルタータイプ
 */
export type TodoFilter = 'all' | 'completed' | 'incomplete';

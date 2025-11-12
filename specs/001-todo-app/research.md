# 技術調査: Todo アプリケーション

**作成日**: 2025-11-11
**対象機能**: Todo アプリ (001-todo-app)

## 調査概要

1日での実装を目標とした Todo アプリケーションの技術選定と実装アプローチを調査。

## 技術選定

### 1. フロントエンド: Vue 3 + TypeScript + Vite

**決定**: Vue 3.3+ (Composition API) + TypeScript 5.x + Vite 5.x

**根拠**:
- Vue 3 Composition API は小規模アプリに最適 (React より学習曲線が緩やか)
- TypeScript strict mode で型安全性を確保
- Vite は高速な開発サーバーとビルドを提供 (HMR < 100ms)
- Constitution 要件 (NFR-017, NFR-018) に完全準拠

**検討した代替案**:
- React + TypeScript: より複雑、ボイラープレート多い
- Vue 2: Options API は古く、Composition API のメリットを享受できない
- Svelte: エコシステムが小さい、Laravel との統合事例が少ない

**ベストプラクティス**:
- Composition API の `<script setup>` 構文を使用 (簡潔性)
- `composables/` ディレクトリでロジックを再利用可能に分離
- Props と Emits に型定義を必須化

### 2. 状態管理: Pinia

**決定**: Pinia 2.x

**根拠**:
- Vue 3 公式推奨の状態管理ライブラリ
- Vuex より軽量でシンプル (TypeScript サポート優秀)
- Todo リスト、フィルタ状態、テーマ設定を一元管理

**検討した代替案**:
- Vuex: Pinia に置き換えられた (Vue 3 では非推奨)
- ローカル state のみ: 複数コンポーネント間でのデータ共有が煩雑

**ベストプラクティス**:
- `stores/todoStore.ts` で Todo 関連の状態とアクションを集約
- Composition API スタイルで定義 (`setup()` 関数形式)
- アクションでは API 呼び出しとエラーハンドリングを実施

### 3. スタイリング: Tailwind CSS

**決定**: Tailwind CSS 3.x

**根拠**:
- ユーティリティファーストで高速開発 (1日実装に最適)
- ダークモード切り替えが `dark:` クラスで簡単に実装可能
- レスポンシブ対応が `sm:`, `md:`, `lg:` で直感的

**検討した代替案**:
- 素の CSS: スタイリングに時間がかかる、ダークモード実装が複雑
- Bootstrap: カスタマイズが面倒、モダンではない
- CSS-in-JS (styled-components): Vue では一般的でない

**ベストプラクティス**:
- `tailwind.config.js` で `darkMode: 'class'` を設定
- カラーパレットをカスタマイズ (プライマリ、セカンダリ、エラー色)
- コンポーネントで共通クラスは `@apply` で抽象化 (必要最小限)

### 4. バックエンド: Laravel 10.x + Sanctum

**決定**: Laravel 10.x LTS + Laravel Sanctum

**根拠**:
- Laravel は PHP エコシステムで最も成熟したフレームワーク
- Sanctum は SPA 認証に特化 (Token ベース、CSRF 保護)
- Eloquent ORM で DB 操作が直感的
- バリデーション、エラーハンドリング、ロギングが標準で強力

**検討した代替案**:
- Lumen: Laravel の軽量版だが、機能不足でメリット少ない
- Symfony: Laravel より複雑、学習コストが高い
- Node.js (Express/Fastify): PHP の要件に反する

**ベストプラクティス**:
- API Routes (`routes/api.php`) で RESTful エンドポイント定義
- Form Request (`StoreTodoRequest`, `UpdateTodoRequest`) でバリデーションを分離
- API Resource (`TodoResource`) でレスポンス形式を統一
- Eloquent Model で `$fillable`, `$casts` を適切に設定

### 5. 認証: Laravel Sanctum (SPA Authentication)

**決定**: Laravel Sanctum の SPA 認証モード

**根拠**:
- Cookie ベースのセッション認証 (CSRF トークン自動管理)
- フロントエンドとバックエンドが同一ドメイン (or サブドメイン) なら最適
- JWT より簡単で安全 (リフレッシュトークン不要)

**検討した代替案**:
- JWT (tymon/jwt-auth): トークン管理が複雑、リフレッシュ機構が必要
- Laravel Passport: OAuth2 対応だがオーバースペック
- セッション認証のみ: API には不向き

**ベストプラクティス**:
- `sanctum/csrf-cookie` エンドポイントで CSRF トークンを取得
- フロントエンドは `axios` で `withCredentials: true` を設定
- 認証ミドルウェア `auth:sanctum` で保護

### 6. データベース: MySQL 8.0

**決定**: MySQL 8.0

**根拠**:
- 開発環境で手軽にセットアップ可能 (MAMP, Docker)
- Laravel の標準サポート (migration, seeder が安定)
- Todo アプリ程度の規模では十分な性能

**検討した代替案**:
- PostgreSQL: より高機能だが、開発環境構築が若干複雑
- SQLite: 開発用には良いが、本番環境非対応

**ベストプラクティス**:
- Migration で `todos` テーブルを定義
- インデックスは `user_id` (将来的なマルチユーザー対応) に設定
- `created_at`, `updated_at` タイムスタンプ自動管理

### 7. API 設計: RESTful API

**決定**: REST API (JSON レスポンス)

**根拠**:
- シンプルで標準的 (HTTP メソッド: GET, POST, PATCH, DELETE)
- Laravel の Resource Controller と相性が良い
- GraphQL はオーバースペック (1日実装には不向き)

**検討した代替案**:
- GraphQL: 柔軟だが実装コストが高い、Apollo Client 必要
- gRPC: Web ブラウザ対応が限定的

**ベストプラクティス**:
- エンドポイント設計:
  - `GET /api/todos` - 一覧取得
  - `POST /api/todos` - 新規作成
  - `PATCH /api/todos/{id}` - 更新
  - `DELETE /api/todos/{id}` - 削除
- レスポンス形式統一:
  ```json
  {
    "data": { ... },
    "message": "成功メッセージ",
    "errors": { ... }
  }
  ```

### 8. バリデーション戦略

**決定**: フロントエンド + バックエンド二重バリデーション

**根拠**:
- フロントエンド: UX 向上 (即座にエラー表示)
- バックエンド: セキュリティ (不正リクエスト防止)
- Constitution 要件 (FR-015, NFR-004) に準拠

**ベストプラクティス**:
- フロントエンド:
  - タイトル必須チェック (空文字列で送信ボタン無効化)
  - 文字数制限 (100文字) を `maxlength` 属性と computed で制御
- バックエンド:
  - `StoreTodoRequest`: `required|string|max:100`
  - `UpdateTodoRequest`: `sometimes|string|max:100`
  - カスタムエラーメッセージを日本語化

### 9. エラーハンドリング

**決定**: 統一されたエラーレスポンスとユーザーフレンドリーなメッセージ

**根拠**:
- Constitution 要件 (FR-021, FR-022, NFR-014) に準拠
- ユーザーが理解しやすい日本語エラーメッセージ

**ベストプラクティス**:
- フロントエンド:
  - `try-catch` で API エラーをキャッチ
  - HTTP ステータスコード別処理:
    - 400: バリデーションエラー (フォーム下部に表示)
    - 404: 「指定された Todo が見つかりません」
    - 500: 「サーバーエラーが発生しました」
    - Network Error: 「ネットワークに接続できません」
  - Toast 通知またはインラインエラー表示
- バックエンド:
  - Laravel の Exception Handler でカスタムレスポンス
  - ログに詳細情報を記録 (Monolog)

### 10. パフォーマンス最適化

**決定**: 仮想スクロール不要、シンプルな最適化のみ

**根拠**:
- 1000件程度なら通常のレンダリングで十分 (Vue 3 は高速)
- 仮想スクロール (vue-virtual-scroller) は実装コストが高い

**ベストプラクティス**:
- フロントエンド:
  - `v-for` に `:key` 必須 (Todo の `id` を使用)
  - Computed プロパティでフィルタリング (リアクティブ)
  - デバウンス不要 (Todo 操作は高頻度でない)
- バックエンド:
  - Eloquent のページネーション (`paginate(100)`) を使用 (オプション)
  - インデックス設定で検索高速化

### 11. ダークモード実装

**決定**: Tailwind CSS の `dark:` クラス + localStorage 永続化

**根拠**:
- Tailwind CSS の `darkMode: 'class'` 設定で簡単実装
- `<html class="dark">` の切り替えで全体に適用
- localStorage でテーマ設定を保存

**ベストプラクティス**:
- `useTheme` composable でテーマ管理
- `document.documentElement.classList.toggle('dark')` で切り替え
- システムのダークモード設定を初期値として取得 (`prefers-color-scheme`)

### 12. レスポンシブ対応

**決定**: Tailwind CSS のブレークポイント + Flexbox/Grid

**根拠**:
- Tailwind の `sm:`, `md:`, `lg:` で段階的対応
- Flexbox で Todo リストをシンプルにレイアウト

**ベストプラクティス**:
- モバイルファースト設計 (375px から設計)
- タップ領域: 最小 44x44px (iOS HIG 準拠)
- フォントサイズ: 16px 以上 (iOS のズーム防止)

## 実装順序

### Phase 0: 環境構築 (30分)
1. Laravel プロジェクト作成 (`composer create-project laravel/laravel backend`)
2. Vue 3 + Vite プロジェクト作成 (`npm create vite@latest frontend -- --template vue-ts`)
3. Tailwind CSS セットアップ
4. MySQL データベース作成
5. Laravel Sanctum インストール・設定

### Phase 1: バックエンド API (2時間)
1. Todo Model + Migration
2. TodoController (CRUD)
3. Form Requests (バリデーション)
4. API Resource (レスポンス整形)
5. API Routes 定義
6. 認証ミドルウェア設定

### Phase 2: フロントエンド基礎 (2時間)
1. Pinia Store 作成 (`todoStore.ts`)
2. API Service 作成 (`todoService.ts`)
3. 型定義 (`types/todo.ts`)
4. TodoForm コンポーネント
5. TodoList コンポーネント
6. TodoItem コンポーネント

### Phase 3: 追加機能 (2時間)
1. 編集機能 (EditTodoModal)
2. フィルタリング機能
3. ダークモード (ThemeToggle)
4. エラーハンドリング強化
5. ローディング状態表示

### Phase 4: 仕上げ (1.5時間)
1. スタイリング調整
2. レスポンシブ対応確認
3. バリデーションメッセージ日本語化
4. ESLint / Prettier 設定
5. 動作確認・バグ修正

### Phase 5: ドキュメント・コミット (0.5時間)
1. README 作成
2. コメント追加
3. Git コミット

## リスク管理

### 高リスク項目
1. **認証実装の複雑さ** → Sanctum SPA 認証の設定ミス
   - 対策: 公式ドキュメント熟読、CORS 設定確認
2. **CSRF トークンエラー** → フロントエンドでトークン取得忘れ
   - 対策: Axios interceptor で自動取得

### 中リスク項目
1. **1日で完成しない** → 機能過多
   - 対策: P3 (フィルタリング、ダークモード) は後回し可能
2. **スタイリングに時間がかかる** → CSS で迷う
   - 対策: Tailwind CSS で高速化、デザインはシンプルに

### 低リスク項目
1. **パフォーマンス問題** → 1000件で遅延
   - 対策: 実測して問題あればページネーション追加

## 成功基準の達成方法

- **SC-001**: Todo 作成から表示まで 3秒以内
  → API レスポンス 200ms + UI レンダリング瞬時で達成
- **SC-003**: 1000件でも遅延 100ms 以内
  → Vue 3 の仮想 DOM で問題なし (実測で確認)
- **SC-008**: XSS/CSRF 脆弱性 0件
  → Vue 3 自動エスケープ + Laravel Sanctum で達成

## 結論

すべての技術選定は以下の基準で決定:
1. **1日実装可能**: 学習コスト低、ボイラープレート少
2. **Constitution 準拠**: セキュリティ、コード品質、API 規律
3. **業界標準**: Vue 3, Laravel, RESTful API
4. **保守性**: TypeScript, Composition API, 責務分離

Phase 1 (設計) に進む準備完了。

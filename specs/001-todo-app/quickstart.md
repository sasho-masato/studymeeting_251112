# クイックスタートガイド: Todo アプリケーション

**作成日**: 2025-11-11
**対象機能**: Todo アプリ (001-todo-app)

## 概要

このガイドでは、Todo アプリケーションのローカル開発環境をセットアップし、実装を開始するための手順を説明します。

## 前提条件

以下のツールがインストールされていることを確認してください:

- **PHP**: 8.2 以上 (`php --version` で確認)
- **Composer**: 2.x (`composer --version` で確認)
- **Node.js**: 20.x 以上 (`node --version` で確認) ※Vite 5.x 要件
- **npm**: 10.x 以上 (`npm --version` で確認)
- **MySQL**: 8.0 以上 (MAMP, XAMPP, Docker などで起動)
- **Git**: 2.x 以上

## セットアップ手順

### 1. バックエンド (Laravel) のセットアップ

#### 1.1 Laravel プロジェクト作成

```bash
# backend ディレクトリを作成
composer create-project laravel/laravel backend

# backend ディレクトリに移動
cd backend
```

#### 1.2 環境変数設定

`.env` ファイルを編集し、データベース接続情報を設定:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=todo_app
DB_USERNAME=root
DB_PASSWORD=your_password
```

#### 1.3 データベース作成

MySQL にログインし、データベースを作成:

```sql
CREATE DATABASE todo_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### 1.4 Laravel Sanctum インストール

```bash
# Sanctum のインストール
composer require laravel/sanctum

# Sanctum の設定ファイルを公開
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"

# マイグレーション実行
php artisan migrate
```

#### 1.5 Sanctum 設定

`config/sanctum.php` を編集:

```php
'stateful' => explode(',', env('SANCTUM_STATEFUL_DOMAINS', sprintf(
    '%s%s',
    'localhost,localhost:3000,localhost:5173,127.0.0.1,127.0.0.1:8000,::1',
    Sanctum::currentApplicationUrlWithPort()
))),
```

`.env` に追加:

```env
SANCTUM_STATEFUL_DOMAINS=localhost:5173
SESSION_DOMAIN=localhost
```

#### 1.6 CORS 設定

`config/cors.php` を編集:

```php
'paths' => ['api/*', 'sanctum/csrf-cookie'],

'allowed_origins' => [env('FRONTEND_URL', 'http://localhost:5173')],

'supports_credentials' => true,
```

#### 1.7 Todo マイグレーション作成

```bash
# マイグレーションファイル作成
php artisan make:migration create_todos_table
```

`database/migrations/xxxx_xx_xx_create_todos_table.php` を編集:

```php
public function up(): void
{
    Schema::create('todos', function (Blueprint $table) {
        $table->id();
        $table->string('title', 100);
        $table->text('memo')->nullable();
        $table->boolean('completed')->default(false);
        $table->timestamps();

        $table->index('completed');
    });
}
```

```bash
# マイグレーション実行
php artisan migrate
```

#### 1.8 Todo Model 作成

```bash
php artisan make:model Todo
```

`app/Models/Todo.php` を編集 (data-model.md を参照)。

#### 1.9 Todo Controller 作成

```bash
php artisan make:controller TodoController --api
```

#### 1.10 API Routes 設定

`routes/api.php` を編集:

```php
use App\Http\Controllers\TodoController;

Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('todos', TodoController::class);
});
```

#### 1.11 開発サーバー起動

```bash
php artisan serve
```

ブラウザで `http://localhost:8000` にアクセスして確認。

---

### 2. フロントエンド (Vue 3 + TypeScript) のセットアップ

#### 2.1 Vue プロジェクト作成

```bash
# プロジェクトルートに戻る
cd ..

# Vite で Vue + TypeScript プロジェクト作成
npm create vite@latest frontend -- --template vue-ts

# frontend ディレクトリに移動
cd frontend

# 依存関係インストール
npm install
```

#### 2.2 Pinia インストール

```bash
npm install pinia
```

`src/main.ts` を編集:

```typescript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './style.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.mount('#app')
```

#### 2.3 Tailwind CSS インストール

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

`tailwind.config.js` を編集:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {},
  },
  plugins: [],
}
```

`src/style.css` を編集:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

#### 2.4 Axios インストール

```bash
npm install axios
```

`src/services/api.ts` を作成:

```typescript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  withCredentials: true,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
});

// CSRF トークン取得
export async function getCsrfToken() {
  await axios.get('http://localhost:8000/sanctum/csrf-cookie', {
    withCredentials: true,
  });
}

export default api;
```

#### 2.5 開発サーバー起動

```bash
npm run dev
```

ブラウザで `http://localhost:5173` にアクセスして確認。

---

### 3. コード品質ツールのセットアップ

#### 3.1 フロントエンド (ESLint + Prettier)

```bash
cd frontend

# ESLint インストール
npm install -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin eslint-plugin-vue

# Prettier インストール
npm install -D prettier eslint-config-prettier eslint-plugin-prettier

# Husky インストール (Git hooks)
npm install -D husky lint-staged
npx husky install
```

`.eslintrc.cjs` を作成:

```javascript
module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:vue/vue3-recommended',
    'prettier',
  ],
  parser: 'vue-eslint-parser',
  parserOptions: {
    ecmaVersion: 'latest',
    parser: '@typescript-eslint/parser',
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint', 'vue'],
  rules: {
    'vue/multi-word-component-names': 'off',
  },
};
```

`.prettierrc` を作成:

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "es5",
  "printWidth": 100,
  "tabWidth": 2
}
```

`package.json` に追加:

```json
{
  "scripts": {
    "lint": "eslint . --ext .vue,.js,.jsx,.cjs,.mjs,.ts,.tsx,.cts,.mts --fix",
    "format": "prettier --write src/"
  },
  "lint-staged": {
    "*.{vue,js,ts}": ["eslint --fix", "prettier --write"]
  }
}
```

#### 3.2 バックエンド (PHP CS Fixer + Laravel Pint)

```bash
cd ../backend

# Laravel Pint は Laravel 10 に標準搭載
php artisan vendor:publish --provider="Laravel\Pint\PintServiceProvider"
```

`pint.json` を作成 (オプション):

```json
{
  "preset": "laravel"
}
```

コード整形実行:

```bash
./vendor/bin/pint
```

---

## ディレクトリ構造

セットアップ完了後のディレクトリ構造:

```text
/
├── backend/                 # Laravel API
│   ├── app/
│   ├── database/
│   ├── routes/
│   └── ...
├── frontend/                # Vue 3 + TypeScript
│   ├── src/
│   ├── public/
│   └── ...
└── specs/                   # 仕様書
    └── 001-todo-app/
        ├── spec.md
        ├── plan.md
        ├── research.md
        ├── data-model.md
        ├── contracts/
        └── quickstart.md
```

---

## 動作確認

### 1. バックエンド API テスト

```bash
# CSRF トークン取得
curl -X GET http://localhost:8000/sanctum/csrf-cookie \
  -H "Accept: application/json" \
  -c cookies.txt

# Todo 一覧取得 (認証必要)
curl -X GET http://localhost:8000/api/todos \
  -H "Accept: application/json" \
  -b cookies.txt
```

### 2. フロントエンド動作確認

ブラウザで `http://localhost:5173` にアクセスし、以下を確認:

- Todo 作成フォームが表示される
- Todo を追加できる
- Todo 一覧が表示される

---

## トラブルシューティング

### CORS エラーが発生する

**原因**: バックエンドの CORS 設定が不正

**解決策**:
1. `config/cors.php` の `supports_credentials` が `true` か確認
2. `allowed_origins` に `http://localhost:5173` が含まれているか確認
3. Laravel キャッシュをクリア: `php artisan config:clear`

### CSRF トークンエラーが発生する

**原因**: Sanctum の設定が不正

**解決策**:
1. `.env` の `SANCTUM_STATEFUL_DOMAINS` に `localhost:5173` が含まれているか確認
2. フロントエンドで `getCsrfToken()` を呼び出しているか確認
3. Axios の `withCredentials: true` が設定されているか確認

### 認証エラー (401) が発生する

**原因**: 認証ミドルウェアが適用されている

**解決策**:
- 開発中は `routes/api.php` の `auth:sanctum` ミドルウェアを一時的に削除
- 認証機能を実装してからミドルウェアを有効化

---

## 次のステップ

1. [spec.md](./spec.md) で要件を確認
2. [data-model.md](./data-model.md) でデータ構造を理解
3. [contracts/api-spec.yaml](./contracts/api-spec.yaml) で API 仕様を確認
4. `/speckit.tasks` コマンドで実装タスクを生成
5. 実装開始

---

## 参考リソース

- [Laravel 10 ドキュメント](https://laravel.com/docs/10.x)
- [Vue 3 ドキュメント](https://vuejs.org/guide/introduction.html)
- [Pinia ドキュメント](https://pinia.vuejs.org/)
- [Tailwind CSS ドキュメント](https://tailwindcss.com/docs)
- [Laravel Sanctum ドキュメント](https://laravel.com/docs/10.x/sanctum)
- [TypeScript ドキュメント](https://www.typescriptlang.org/docs/)

# Todo アプリケーション

シンプルな Todo 管理アプリケーション。Vue 3 + TypeScript (フロントエンド) と Laravel (バックエンド) で構築。

## 技術スタック

- **フロントエンド**: Vue 3, TypeScript, Vite, Pinia, Tailwind CSS
- **バックエンド**: Laravel 10, PHP 8.2+
- **データベース**: MySQL 8.0
- **コンテナ**: Docker Compose
- **Node.js**: 20.x (Vite 要件)

## 前提条件

- Docker Desktop インストール済み
- Git インストール済み

## クイックスタート

### ステップ1: プロジェクト初期化

**重要**: ローカル環境の PHP/Composer は不要です。Docker 内で初期化します。

```bash
# 実行権限付与（初回のみ）
chmod +x init-all.sh setup.sh

# Laravel + Vue プロジェクトを Docker 内で作成
./init-all.sh
```

このスクリプトは以下を実行します:
- Laravel プロジェクト作成 (backend/)
- Vue 3 プロジェクト作成 (frontend/)
- Laravel の .env 自動設定

### ステップ2: コードテンプレートをコピー

コードテンプレートを自動コピー:

```bash
# specs/001-todo-app/templates/ から backend/, frontend/ にコピー
./copy-templates.sh
```

このスクリプトは以下のファイルを自動的にコピーします:

**Backend** (`backend/` 配下):
- `app/Models/Todo.php`
- `app/Repositories/TodoRepository.php`
- `app/Http/Controllers/TodoController.php`
- `app/Http/Requests/StoreTodoRequest.php`
- `app/Http/Requests/UpdateTodoRequest.php`
- `app/Http/Resources/TodoResource.php`
- `app/Exceptions/Handler.php`

**Frontend** (`frontend/src/` 配下):
- `types/todo.ts`
- `services/api.ts`
- `services/todoService.ts`
- `stores/todoStore.ts`
- `composables/useTodos.ts`
- `App.vue`
- `components/TodoForm.vue`
- `components/TodoList.vue`
- `components/TodoItem.vue`
- `components/FilterButtons.vue`
- `components/ErrorMessage.vue`

### ステップ3: Docker コンテナ起動

```bash
# すべてのコンテナを起動
./setup.sh
```

### 手動セットアップ（上級者向け）

```bash
# 既存コンテナ停止
docker-compose down -v

# すべてのコンテナを起動
docker-compose up -d

# ログ確認
docker-compose logs -f
```

### アクセス

- **フロントエンド**: http://localhost:5173
- **バックエンドAPI**: http://localhost:8000/api
- **MySQL**: localhost:3306

**注意**: 初回起動時は依存関係のインストールに数分かかります。

## ディレクトリ構造

**正しい構造** (トップレベル):

```
studymeeting_251112/     # プロジェクトルート
│
├── backend/             # Laravel API（トップレベル）
│   ├── app/
│   │   ├── Models/
│   │   │   └── Todo.php
│   │   ├── Repositories/
│   │   │   └── TodoRepository.php
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   └── TodoController.php
│   │   │   ├── Requests/
│   │   │   │   ├── StoreTodoRequest.php
│   │   │   │   └── UpdateTodoRequest.php
│   │   │   └── Resources/
│   │   │       └── TodoResource.php
│   │   └── Exceptions/
│   │       └── Handler.php
│   ├── database/
│   ├── routes/
│   └── .env
│
├── frontend/            # Vue 3 SPA（トップレベル）
│   ├── src/
│   │   ├── components/
│   │   │   ├── TodoForm.vue
│   │   │   ├── TodoList.vue
│   │   │   ├── TodoItem.vue
│   │   │   ├── FilterButtons.vue
│   │   │   └── ErrorMessage.vue
│   │   ├── composables/
│   │   │   └── useTodos.ts
│   │   ├── services/
│   │   │   ├── api.ts
│   │   │   └── todoService.ts
│   │   ├── stores/
│   │   │   └── todoStore.ts
│   │   ├── types/
│   │   │   └── todo.ts
│   │   └── App.vue
│   ├── package.json
│   └── vite.config.ts
│
├── specs/               # 仕様書
│   └── 001-todo-app/
│       ├── spec.md
│       ├── plan.md
│       ├── data-model.md
│       └── contracts/
│
├── docker-compose.yml   # Docker設定
├── init-all.sh          # 初期化スクリプト
├── copy-templates.sh    # テンプレートコピー
└── setup.sh             # Docker起動
```

**⚠️ 誤った構造（避けるべき）**:
```
❌ backend/backend/  # ネストしている
❌ backend/frontend/ # 混在している
```

## 主要コンポーネント

### バックエンド

| ファイル | 責務 |
|---------|------|
| `Todo.php` | Eloquent Model（データ表現） |
| `TodoRepository.php` | データアクセス層（DB操作） |
| `TodoController.php` | HTTPリクエスト処理 |
| `StoreTodoRequest.php` | 作成時バリデーション |
| `UpdateTodoRequest.php` | 更新時バリデーション |
| `TodoResource.php` | APIレスポンス整形 |
| `Handler.php` | 共通エラーハンドリング |

### フロントエンド

| ファイル | 責務 |
|---------|------|
| `todo.ts` | TypeScript型定義 |
| `api.ts` | Axios基盤設定 |
| `todoService.ts` | Todo API通信 |
| `todoStore.ts` | Pinia状態管理 |
| `useTodos.ts` | Composable（ストアアクセス） |
| `TodoForm.vue` | 作成フォーム |
| `TodoList.vue` | 一覧表示 |
| `TodoItem.vue` | 個別Todo表示 |
| `FilterButtons.vue` | フィルタボタン |
| `ErrorMessage.vue` | エラー表示 |

## API エンドポイント

| メソッド | パス | 説明 |
|---------|------|------|
| GET | `/api/todos` | Todo一覧取得 |
| GET | `/api/todos?filter=completed` | 完了済みのみ |
| GET | `/api/todos?filter=incomplete` | 未完了のみ |
| POST | `/api/todos` | Todo作成 |
| PATCH | `/api/todos/{id}` | Todo更新 |
| DELETE | `/api/todos/{id}` | Todo削除 |

## 開発コマンド

### Docker

```bash
# コンテナ起動
docker-compose up -d

# コンテナ停止
docker-compose down

# コンテナ再ビルド
docker-compose up -d --build

# ログ確認
docker-compose logs -f [service-name]
```

### バックエンド（Laravel）

```bash
# コンテナ内に入る
docker exec -it todo-app-backend bash

# マイグレーション実行
php artisan migrate

# マイグレーションリセット
php artisan migrate:fresh

# コード整形
./vendor/bin/pint
```

### フロントエンド（Vue）

```bash
# コンテナ内に入る
docker exec -it todo-app-frontend sh

# Lint実行
npm run lint

# ビルド
npm run build
```

## トラブルシューティング

### ポート競合エラー

既に別のサービスが使用している場合、`docker-compose.yml` のポート番号を変更:

```yaml
ports:
  - "8001:8000"  # バックエンド
  - "5174:5173"  # フロントエンド
  - "3307:3306"  # MySQL
```

### データベース接続エラー

コンテナが完全に起動するまで待機:

```bash
docker-compose logs db
```

### CORSエラー

`backend/config/cors.php` と `.env` の設定を確認。

## ライセンス

MIT

## 参考資料

- [仕様書](specs/001-todo-app/spec.md)
- [実装計画](specs/001-todo-app/plan.md)
- [API仕様](specs/001-todo-app/contracts/api-spec.yaml)

# データモデル: Todo アプリケーション

**作成日**: 2025-11-11
**対象機能**: Todo アプリ (001-todo-app)

## エンティティ一覧

### Todo

Todo アイテムを表現するメインエンティティ。

## エンティティ詳細

### Todo

**概要**: ユーザーが作成する個々の Todo アイテム

**属性**:

| フィールド名 | 型 | NULL許可 | デフォルト | 説明 |
|------------|------|---------|-----------|------|
| `id` | BIGINT UNSIGNED | NO | AUTO_INCREMENT | 一意識別子 (主キー) |
| `title` | VARCHAR(100) | NO | - | Todo のタイトル (必須、最大100文字) |
| `memo` | TEXT | YES | NULL | Todo のメモ (任意、詳細情報) |
| `completed` | BOOLEAN | NO | false | 完了状態 (true: 完了, false: 未完了) |
| `created_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP | 作成日時 |
| `updated_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP ON UPDATE | 更新日時 |

**インデックス**:
- PRIMARY KEY: `id`
- INDEX: `completed` (フィルタリングクエリの高速化)

**制約**:
- `title`: NOT NULL, LENGTH <= 100
- `completed`: NOT NULL, DEFAULT false

**バリデーションルール**:
- `title`: 必須、文字列、最大100文字
- `memo`: 任意、文字列
- `completed`: 真偽値

## エンティティ関係図 (ER図)

```text
┌─────────────────────────┐
│         Todo            │
├─────────────────────────┤
│ id: BIGINT (PK)         │
│ title: VARCHAR(100)     │
│ memo: TEXT              │
│ completed: BOOLEAN      │
│ created_at: TIMESTAMP   │
│ updated_at: TIMESTAMP   │
└─────────────────────────┘
```

**注**: 現在は単一エンティティのみ。将来的に User エンティティを追加する場合は `user_id` 外部キーを追加。

## 状態遷移

### Todo の完了状態

```text
┌──────────┐                ┌──────────┐
│          │   チェックON   │          │
│  未完了  │  ───────────>  │   完了   │
│ (false)  │                │  (true)  │
│          │  <───────────  │          │
└──────────┘   チェックOFF  └──────────┘
```

**遷移ルール**:
- 未完了 → 完了: ユーザーがチェックボックスをクリック (`PATCH /todos/{id}` で `completed: true`)
- 完了 → 未完了: ユーザーが再度チェックボックスをクリック (`PATCH /todos/{id}` で `completed: false`)
- 初期状態: 新規作成時は必ず「未完了」(`completed: false`)

## データベーススキーマ (SQL)

### MySQL Migration

```sql
CREATE TABLE `todos` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(100) NOT NULL,
  `memo` TEXT NULL,
  `completed` BOOLEAN NOT NULL DEFAULT false,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_completed` (`completed`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

### Laravel Migration

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('todos', function (Blueprint $table) {
            $table->id();
            $table->string('title', 100);
            $table->text('memo')->nullable();
            $table->boolean('completed')->default(false);
            $table->timestamps();

            // Index for filtering by completed status
            $table->index('completed');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('todos');
    }
};
```

## TypeScript 型定義

### Frontend (Vue 3 + TypeScript)

```typescript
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
```

## Laravel Eloquent Model

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

/**
 * Todo Model
 *
 * @property int $id
 * @property string $title
 * @property string|null $memo
 * @property bool $completed
 * @property \Illuminate\Support\Carbon $created_at
 * @property \Illuminate\Support\Carbon $updated_at
 */
class Todo extends Model
{
    use HasFactory;

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'todos';

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'title',
        'memo',
        'completed',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'completed' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Scope a query to only include incomplete todos.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeIncomplete($query)
    {
        return $query->where('completed', false);
    }

    /**
     * Scope a query to only include completed todos.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeCompleted($query)
    {
        return $query->where('completed', true);
    }
}
```

## データ整合性ルール

### 作成時
- `title` は必須 (空文字列不可)
- `memo` は任意 (NULL または空文字列可)
- `completed` は必ず `false` (新規作成時は未完了)

### 更新時
- `title` を空文字列に更新不可 (バリデーションエラー)
- `memo` は NULL に更新可能
- `completed` は `true` / `false` のみ許可

### 削除時
- 物理削除 (ソフトデリートは範囲外)
- 削除時にカスケード制約なし (単一テーブル)

## サンプルデータ

### Seeder (開発用)

```php
<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Todo;

class TodoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Todo::create([
            'title' => '牛乳を買う',
            'memo' => 'スーパーで低脂肪牛乳を購入',
            'completed' => false,
        ]);

        Todo::create([
            'title' => '会議資料を作成',
            'memo' => null,
            'completed' => false,
        ]);

        Todo::create([
            'title' => 'ジムに行く',
            'memo' => '月曜・水曜・金曜',
            'completed' => true,
        ]);

        Todo::create([
            'title' => '本を読む',
            'memo' => '「クリーンアーキテクチャ」を読了',
            'completed' => true,
        ]);
    }
}
```

## パフォーマンス考慮事項

### インデックス戦略
- `completed` カラムにインデックス → フィルタリングクエリ (`WHERE completed = false`) の高速化
- `created_at` にインデックス不要 → ソートは少量データのため影響小

### クエリ最適化
- `SELECT *` は避けず、Eloquent のデフォルトで全カラム取得 (シンプルなテーブルのため問題なし)
- N+1 問題なし (単一テーブル、リレーションなし)

### スケーリング考慮
- 将来的にユーザーテーブルを追加する場合: `user_id` カラムと外部キー制約を追加
- パーティショニング不要 (1000件程度では効果なし)

## セキュリティ考慮事項

### SQL インジェクション対策
- Laravel Eloquent の Prepared Statements で自動防御
- Raw Query は使用しない

### XSS 対策
- データベースには生のデータを保存 (エスケープしない)
- 出力時に Vue 3 / Laravel Blade の自動エスケープ機能で防御

### データ漏洩防止
- `id` は連番 (UUID は不要、単一ユーザーのため推測されても問題なし)
- 将来的にマルチユーザー対応時は認可チェック追加 (Policy)

## まとめ

- **エンティティ**: Todo のみ (シンプル)
- **状態**: completed フラグで完了/未完了を管理
- **バリデーション**: title 必須 (最大100文字)、memo 任意
- **パフォーマンス**: completed インデックスでフィルタリング高速化
- **拡張性**: user_id 追加でマルチユーザー対応可能

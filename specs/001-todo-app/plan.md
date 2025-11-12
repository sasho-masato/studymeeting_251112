# 実装計画: Todo アプリケーション

**Branch**: `001-todo-app` | **Date**: 2025-11-11 | **Spec**: [spec.md](./spec.md)
**入力**: 機能仕様書 `/specs/001-todo-app/spec.md`

**Note**: このテンプレートは `/speckit.plan` コマンドによって入力されます。

## 概要

シンプルな Todo アプリケーションの実装。ユーザーは Todo の作成、表示、編集、削除、完了管理ができる。フロントエンドは Vue 3 + TypeScript、バックエンドは Laravel API で構築。認証機能を含み、レスポンシブ対応。1日での実装完了を目標とする。

## Technical Context

**Language/Version**:
- フロントエンド: TypeScript 5.x (strict mode), Node.js 20.x+
- バックエンド: PHP 8.2+ (Laravel 10.x LTS)

**Primary Dependencies**:
- フロントエンド: Vue 3.3+, Vite 5.x, Pinia (状態管理)
- バックエンド: Laravel 10.x, Laravel Sanctum (認証)
- スタイリング: Tailwind CSS or 素の CSS

**Storage**: MySQL 8.0 (開発環境は MySQL を優先、本番環境で PostgreSQL も対応可能)

**Testing**:
- フロントエンド: Vitest (ユニットテスト - 任意)
- バックエンド: PHPUnit (Laravel標準 - 任意)
- E2E: なし (1日実装のため範囲外)

**Target Platform**:
- Web ブラウザ (Chrome, Safari, Firefox, Edge - 最新版と1世代前)
- レスポンシブ対応 (スマートフォン 375px〜、デスクトップ 1024px〜)

**Project Type**: Web アプリケーション (フロントエンド + バックエンド API)

**Performance Goals**:
- API レスポンス: 200ms 以内
- 初回ロード: 1秒以内
- 1000件の Todo 表示でも UI 固まらず (遅延 100ms 以内)

**Constraints**:
- 1日での実装完了 (8時間稼働想定)
- 単独開発者
- デモ用途 (本番環境非対応)
- 認証は簡易的な Token ベース (Sanctum SPA)

**Scale/Scope**:
- ユーザー数: 単一ユーザーまたは少人数 (10人以下)
- Todo 件数: 最大 1000件を想定
- 同時接続: 10セッション以下

## Constitution Check

*GATE: Phase 0 研究前に合格必須。Phase 1 設計後に再チェック。*

### I. コード品質と一貫性（必須・例外なし）
- ✅ **合格**: ESLint + Prettier (フロントエンド)、PHP CS Fixer + Laravel Pint (バックエンド) を設定
- ✅ **合格**: Git hooks (Husky / pre-commit) でコミット前に自動チェック

### II. セキュリティファースト
- ✅ **合格**: XSS 対策 (Vue 3 の自動エスケープ + Laravel のエスケープ機能)
- ✅ **合格**: CSRF 対策 (Laravel Sanctum の CSRF トークン)
- ✅ **合格**: 入力バリデーション (フロント + バックエンド両方で実施)
- ✅ **合格**: 認証 (Laravel Sanctum - Token ベース SPA 認証)
- ⚠️ **要確認**: OWASP ASVS Level 2 準拠 → デモ用途のため簡易実装、本番環境では強化必須

### III. API仕様の規律
- ✅ **合格**: 仕様レビュー (spec.md) → 設計 (contracts/) → 実装の順序を遵守
- ✅ **合格**: API 契約を Phase 1 で OpenAPI 形式で文書化

### IV. コメントによるドキュメント化
- ✅ **合格**: 関数・メソッドに JSDoc/PHPDoc コメント必須
- ✅ **合格**: 複雑なロジックにインラインコメント
- ✅ **合格**: エッジケースをコード内に文書化

### V. 必要に応じたテスト
- ✅ **合格**: テストは任意 (仕様に明示なし)
- ✅ **合格**: 重要ロジック (バリデーション、認証) にはユニットテスト推奨だが、1日実装のため最小限

### 判定: ✅ すべてのゲート合格 (セキュリティは簡易実装で許容)

## Project Structure

### Documentation (this feature)

```text
specs/001-todo-app/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
backend/                      # Laravel API
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── TodoController.php
│   │   ├── Requests/
│   │   │   ├── StoreTodoRequest.php
│   │   │   └── UpdateTodoRequest.php
│   │   └── Resources/
│   │       └── TodoResource.php
│   └── Models/
│       └── Todo.php
├── database/
│   └── migrations/
│       └── 2025_11_11_create_todos_table.php
├── routes/
│   └── api.php
└── tests/                    # 任意
    └── Feature/
        └── TodoControllerTest.php

frontend/                     # Vue 3 + TypeScript
├── src/
│   ├── components/
│   │   ├── TodoForm.vue
│   │   ├── TodoList.vue
│   │   ├── TodoItem.vue
│   │   ├── EditTodoModal.vue
│   │   └── ThemeToggle.vue
│   ├── composables/
│   │   ├── useTodos.ts
│   │   ├── useTheme.ts
│   │   └── useAuth.ts
│   ├── services/
│   │   ├── api.ts
│   │   └── todoService.ts
│   ├── stores/
│   │   └── todoStore.ts     # Pinia store
│   ├── types/
│   │   └── todo.ts
│   ├── App.vue
│   └── main.ts
├── tests/                    # 任意
│   └── unit/
│       └── useTodos.test.ts
└── vite.config.ts
```

**Structure Decision**: Web アプリケーション構成を採用。バックエンド (Laravel) とフロントエンド (Vue 3) を分離し、RESTful API で通信。フロントエンドは Composition API + Pinia でシンプルな状態管理を実現。

## Complexity Tracking

> **Constitution Check に違反がないため、このセクションは空**

すべての原則に準拠しており、複雑性の正当化は不要。

## 成果物一覧

### Phase 0: Research (完了)
- ✅ [research.md](./research.md) - 技術選定と実装アプローチの調査結果

### Phase 1: Design & Contracts (完了)
- ✅ [data-model.md](./data-model.md) - データベーススキーマと型定義
- ✅ [contracts/api-spec.yaml](./contracts/api-spec.yaml) - OpenAPI 3.0 仕様書
- ✅ [quickstart.md](./quickstart.md) - 開発環境セットアップガイド
- ✅ CLAUDE.md - エージェントコンテキスト更新完了

### Phase 2: Task Generation (次のステップ)
- ⏭️ tasks.md - `/speckit.tasks` コマンドで生成

## 次のステップ

1. **タスク生成**: `/speckit.tasks` コマンドを実行してタスクリストを生成
2. **環境構築**: [quickstart.md](./quickstart.md) の手順に従ってセットアップ
3. **実装開始**: tasks.md の優先度順にタスクを実装
4. **検証**: spec.md の受け入れ基準に対して検証

## 計画完了サマリー

| 項目 | ステータス |
|-----|----------|
| 技術選定 | ✅ 完了 |
| Constitution Check | ✅ 合格 |
| データモデル設計 | ✅ 完了 |
| API 契約定義 | ✅ 完了 |
| 開発環境ガイド | ✅ 完了 |
| エージェントコンテキスト | ✅ 更新済み |

**準備完了**: 実装フェーズに進む準備が整いました。

#!/bin/bash

echo "=========================================="
echo "コードテンプレートをコピー"
echo "=========================================="

# Backend ファイルが存在するか確認
if [ ! -d "backend/app" ]; then
  echo "❌ エラー: backend ディレクトリが見つかりません"
  echo "先に ./init-all.sh を実行してください"
  exit 1
fi

# Frontend ファイルが存在するか確認
if [ ! -d "frontend/src" ]; then
  echo "❌ エラー: frontend ディレクトリが見つかりません"
  echo "先に ./init-all.sh を実行してください"
  exit 1
fi

TEMPLATE_DIR="specs/001-todo-app/templates"

# Templates ディレクトリの存在確認
if [ ! -d "$TEMPLATE_DIR" ]; then
  echo "❌ エラー: テンプレートディレクトリが見つかりません"
  echo "テンプレート: $TEMPLATE_DIR"
  exit 1
fi

echo ""
echo "[Backend] Laravel ファイルをコピー中..."

# Create necessary directories
mkdir -p backend/app/Repositories
mkdir -p backend/app/Http/Requests
mkdir -p backend/app/Http/Resources

# Copy backend files
cp "$TEMPLATE_DIR/backend/app/Models/Todo.php" "backend/app/Models/Todo.php"
echo "✓ backend/app/Models/Todo.php"

cp "$TEMPLATE_DIR/backend/app/Repositories/TodoRepository.php" "backend/app/Repositories/TodoRepository.php"
echo "✓ backend/app/Repositories/TodoRepository.php"

cp "$TEMPLATE_DIR/backend/app/Http/Controllers/TodoController.php" "backend/app/Http/Controllers/TodoController.php"
echo "✓ backend/app/Http/Controllers/TodoController.php"

cp "$TEMPLATE_DIR/backend/app/Http/Requests/StoreTodoRequest.php" "backend/app/Http/Requests/StoreTodoRequest.php"
echo "✓ backend/app/Http/Requests/StoreTodoRequest.php"

cp "$TEMPLATE_DIR/backend/app/Http/Requests/UpdateTodoRequest.php" "backend/app/Http/Requests/UpdateTodoRequest.php"
echo "✓ backend/app/Http/Requests/UpdateTodoRequest.php"

cp "$TEMPLATE_DIR/backend/app/Http/Resources/TodoResource.php" "backend/app/Http/Resources/TodoResource.php"
echo "✓ backend/app/Http/Resources/TodoResource.php"

cp "$TEMPLATE_DIR/backend/app/Exceptions/Handler.php" "backend/app/Exceptions/Handler.php"
echo "✓ backend/app/Exceptions/Handler.php"

# Copy migration file
cp "$TEMPLATE_DIR/backend/database/migrations/2024_01_01_000000_create_todos_table.php" "backend/database/migrations/2024_01_01_000000_create_todos_table.php"
echo "✓ backend/database/migrations/2024_01_01_000000_create_todos_table.php"

# Copy routes file
cp "$TEMPLATE_DIR/backend/routes/api.php" "backend/routes/api.php"
echo "✓ backend/routes/api.php"

echo ""
echo "[Frontend] Vue ファイルをコピー中..."

# Create necessary directories
mkdir -p frontend/src/types
mkdir -p frontend/src/services
mkdir -p frontend/src/stores
mkdir -p frontend/src/composables
mkdir -p frontend/src/components

# Copy frontend files
cp "$TEMPLATE_DIR/frontend/src/types/todo.ts" "frontend/src/types/todo.ts"
echo "✓ frontend/src/types/todo.ts"

cp "$TEMPLATE_DIR/frontend/src/services/api.ts" "frontend/src/services/api.ts"
echo "✓ frontend/src/services/api.ts"

cp "$TEMPLATE_DIR/frontend/src/services/todoService.ts" "frontend/src/services/todoService.ts"
echo "✓ frontend/src/services/todoService.ts"

cp "$TEMPLATE_DIR/frontend/src/stores/todoStore.ts" "frontend/src/stores/todoStore.ts"
echo "✓ frontend/src/stores/todoStore.ts"

cp "$TEMPLATE_DIR/frontend/src/composables/useTodos.ts" "frontend/src/composables/useTodos.ts"
echo "✓ frontend/src/composables/useTodos.ts"

cp "$TEMPLATE_DIR/frontend/src/App.vue" "frontend/src/App.vue"
echo "✓ frontend/src/App.vue"

cp "$TEMPLATE_DIR/frontend/src/components/TodoForm.vue" "frontend/src/components/TodoForm.vue"
echo "✓ frontend/src/components/TodoForm.vue"

cp "$TEMPLATE_DIR/frontend/src/components/TodoList.vue" "frontend/src/components/TodoList.vue"
echo "✓ frontend/src/components/TodoList.vue"

cp "$TEMPLATE_DIR/frontend/src/components/TodoItem.vue" "frontend/src/components/TodoItem.vue"
echo "✓ frontend/src/components/TodoItem.vue"

cp "$TEMPLATE_DIR/frontend/src/components/FilterButtons.vue" "frontend/src/components/FilterButtons.vue"
echo "✓ frontend/src/components/FilterButtons.vue"

cp "$TEMPLATE_DIR/frontend/src/components/ErrorMessage.vue" "frontend/src/components/ErrorMessage.vue"
echo "✓ frontend/src/components/ErrorMessage.vue"

# Copy main.ts and configuration files
cp "$TEMPLATE_DIR/frontend/src/main.ts" "frontend/src/main.ts"
echo "✓ frontend/src/main.ts"

cp "$TEMPLATE_DIR/frontend/src/style.css" "frontend/src/style.css"
echo "✓ frontend/src/style.css"

cp "$TEMPLATE_DIR/frontend/tailwind.config.js" "frontend/tailwind.config.js"
echo "✓ frontend/tailwind.config.js"

echo ""
echo "=========================================="
echo "コードテンプレートのコピー完了!"
echo "=========================================="
echo ""
echo "次のステップ:"
echo "1. Docker コンテナを起動: ./setup.sh"
echo "2. ブラウザで http://localhost:5173 にアクセス"
echo "=========================================="

#!/bin/bash

echo "=========================================="
echo "Todo App - 完全初期化"
echo "=========================================="

# カレントディレクトリを確認
echo "作業ディレクトリ: $(pwd)"

# Laravel プロジェクト作成
echo ""
echo "[1/3] Laravel プロジェクト作成中..."
if [ ! -d "backend/app" ]; then
  # backend ディレクトリを削除（誤った構造の場合）
  rm -rf backend

  # トップレベルで Laravel プロジェクトを作成
  docker run --rm -v $(pwd):/app -w /app composer:latest \
    create-project laravel/laravel backend --prefer-dist

  echo "✓ Laravel プロジェクト作成完了"
else
  echo "✓ backend/app が既存 (スキップ)"
fi

# Vue プロジェクト作成
echo ""
echo "[2/3] Vue 3 プロジェクト作成中..."
if [ ! -d "frontend/src" ]; then
  # frontend ディレクトリを削除（誤った構造の場合）
  rm -rf frontend

  # Vite で Vue + TypeScript プロジェクトを作成
  docker run --rm -v $(pwd):/app -w /app node:20-alpine \
    sh -c "npm create vite@latest frontend -- --template vue-ts && cd frontend && npm install"

  echo "✓ Vue 3 プロジェクト作成完了"
else
  echo "✓ frontend/src が既存 (スキップ)"
fi

# backend/.env の設定
echo ""
echo "[3/3] Laravel 環境変数を設定中..."
if [ -f "backend/.env" ]; then
  # macOS と Linux 両対応の sed
  if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    sed -i '' 's/DB_HOST=127.0.0.1/DB_HOST=db/' backend/.env
    sed -i '' 's/DB_DATABASE=laravel/DB_DATABASE=todo_app/' backend/.env
    sed -i '' 's/DB_USERNAME=root/DB_USERNAME=todo_user/' backend/.env
    sed -i '' 's/DB_PASSWORD=/DB_PASSWORD=todo_pass/' backend/.env
  else
    # Linux
    sed -i 's/DB_HOST=127.0.0.1/DB_HOST=db/' backend/.env
    sed -i 's/DB_DATABASE=laravel/DB_DATABASE=todo_app/' backend/.env
    sed -i 's/DB_USERNAME=root/DB_USERNAME=todo_user/' backend/.env
    sed -i 's/DB_PASSWORD=/DB_PASSWORD=todo_pass/' backend/.env
  fi
  echo "✓ .env 設定完了"
fi

echo ""
echo "=========================================="
echo "初期化完了!"
echo "=========================================="
echo ""
echo "ディレクトリ構造を確認:"
echo ""
ls -la backend/ | head -10
echo ""
ls -la frontend/ | head -10
echo ""
echo "=========================================="
echo "次のステップ:"
echo "1. 生成されたコードテンプレートをコピー"
echo "2. Docker コンテナを起動: ./setup.sh"
echo "=========================================="

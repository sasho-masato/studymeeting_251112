#!/bin/bash

echo "=========================================="
echo "Laravel プロジェクト初期化 (Docker内)"
echo "=========================================="

# backend ディレクトリが存在しない場合のみ作成
if [ ! -d "backend" ]; then
  echo "Creating backend directory..."
  mkdir -p backend
fi

# Laravel プロジェクトを Docker コンテナ内で作成
echo "Installing Laravel in Docker container..."
docker run --rm -v $(pwd):/app -w /app composer:latest create-project laravel/laravel backend --prefer-dist

echo ""
echo "=========================================="
echo "Laravel 初期化完了!"
echo "=========================================="
echo ""
echo "次のステップ:"
echo "1. backend/.env を編集してDB設定を更新"
echo "2. ./setup.sh を実行してコンテナ起動"
echo "=========================================="

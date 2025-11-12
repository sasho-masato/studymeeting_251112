#!/bin/bash

echo "=========================================="
echo "Vue 3 プロジェクト初期化 (Docker内)"
echo "=========================================="

# frontend ディレクトリが存在しない場合のみ作成
if [ ! -d "frontend" ]; then
  echo "Creating Vue 3 project in Docker container..."
  docker run --rm -v $(pwd):/app -w /app node:20-alpine sh -c "npm create vite@latest frontend -- --template vue-ts"
fi

echo ""
echo "=========================================="
echo "Vue 3 初期化完了!"
echo "=========================================="
echo ""
echo "次のステップ:"
echo "1. 生成されたコードを frontend/ にコピー"
echo "2. ./setup.sh を実行してコンテナ起動"
echo "=========================================="

#!/bin/bash

echo "=========================================="
echo "Todo App - Docker Setup"
echo "=========================================="

# 既存のコンテナを停止・削除
echo "Stopping existing containers..."
docker compose down -v

# Docker Compose で起動
echo "Starting Docker containers..."
docker compose up -d

# ログを表示
echo ""
echo "=========================================="
echo "Setup Complete!"
echo "=========================================="
echo ""
echo "Frontend: http://localhost:5173"
echo "Backend:  http://localhost:8000"
echo "MySQL:    localhost:3306"
echo ""
echo "View logs with: docker compose logs -f"
echo "=========================================="

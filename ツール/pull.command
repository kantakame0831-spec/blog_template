#!/bin/bash
# ✅ このファイルの場所（プロジェクトルート）に移動
cd "$(dirname "$0")/.."

echo "--- 🚀 ブログの最新化を開始します ---"

# 最新の状態を取得
git pull origin main

echo "--- ✅ 完了しました。3秒後に閉じます ---"
sleep 3
exit
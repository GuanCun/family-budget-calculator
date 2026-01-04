#!/bin/bash

echo "🚀 家庭财务计算器 - 快速启动"
echo "================================"
echo ""

# 检查 Node.js 是否安装
if ! command -v node &> /dev/null
then
    echo "❌ 未检测到 Node.js，请先安装 Node.js"
    echo "下载地址: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js 版本: $(node -v)"
echo ""

# 检查是否已安装依赖
if [ ! -d "node_modules" ]; then
    echo "📦 正在安装依赖..."
    npm install
    echo ""
fi

echo "✨ 启动开发服务器..."
echo ""
echo "访问地址: http://localhost:5173"
echo "按 Ctrl+C 停止服务"
echo ""

npm run dev

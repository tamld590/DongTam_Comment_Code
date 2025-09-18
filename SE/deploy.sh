#!/bin/bash
set -e  # Nếu có lỗi thì dừng script

echo "🚀 START DEPLOYING..."

# Build backend
cd backend
npm install
npm run build

# Build frontend
cd ../frontend
npm install
npm run build --no-lint # Nếu lỗi ESLint: dùng `npm run build -- --no-lint`

# Chạy PM2
cd ..
pm2 start ecosystem.config.js
pm2 save

echo "✅ DONE! All services deployed."

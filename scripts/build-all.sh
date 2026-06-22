#!/bin/bash
# HOXBOX - Build All Projects

set -e

echo "🔨 Building all HOXBOX projects..."
echo "==================================="

# Build Android
echo "📱 Building Android..."
cd android-app
if [ -d "android" ]; then
    cd android && ./gradlew assembleDebug && cd ..
fi

# Build Backend
echo "⚙️ Building Backend..."
cd backend
npm run build

# Build Dashboard
echo "📊 Building Dashboard..."
cd ../dashboard
npm run build

# Build API Gateway
echo "🌐 Building API..."
cd ../api
npm run build

# Build Frontend Web
echo "🌍 Building Frontend Web..."
cd ../frontend-web
npm run build

# Build Shared Design System
echo "🎨 Building Shared Design System..."
cd ../shared-design-system
npm run build

echo ""
echo "✅ All builds complete!"

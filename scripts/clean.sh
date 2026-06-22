#!/bin/bash
# HOXBOX - Clean All Build Artifacts

echo "🧹 Cleaning all build artifacts..."
echo "==================================="

# Clean Android
echo "📱 Cleaning Android..."
cd android-app/android && ./gradlew clean && cd ../..

# Clean node modules
echo "📦 Cleaning node_modules..."
find . -name "node_modules" -type d -exec rm -rf {} + 2>/dev/null || true

# Clean build folders
echo "🏗️ Cleaning build folders..."
find . -name "dist" -type d -exec rm -rf {} + 2>/dev/null || true
find . -name "build" -type d -exec rm -rf {} + 2>/dev/null || true

echo ""
echo "✅ Clean complete!"

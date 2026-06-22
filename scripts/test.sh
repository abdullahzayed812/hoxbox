#!/bin/bash
# HOXBOX - Run All Tests

set -e

echo "🧪 Running all tests..."
echo "======================"

# Backend tests
echo "⚙️ Backend tests..."
cd backend && npm test && cd ..

# Dashboard tests
echo "📊 Dashboard tests..."
cd dashboard && npm test && cd ..

# API tests
echo "🌐 API tests..."
cd api && npm test && cd ..

# Shared tests
echo "🎨 Shared tests..."
cd shared-design-system && npm test && cd ..

echo ""
echo "✅ All tests passed!"

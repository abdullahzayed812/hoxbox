#!/bin/bash
# HOXBOX - Development Setup Script
# Run this script to set up the development environment

set -e

echo "🔧 HOXBOX Development Setup"
echo "============================"

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Check Node.js
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}Node.js not found. Please install Node.js 18+${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Node.js found${NC}"

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install Android dependencies
echo "📱 Setting up Android..."
cd android-app && npm install && cd ..

# Install iOS dependencies
echo "🍎 Setting up iOS..."
cd ios-app && npm install && cd ..

# Install Backend dependencies
echo "⚙️ Setting up Backend..."
cd backend && npm install && cd ..

# Install Dashboard dependencies
echo "📊 Setting up Dashboard..."
cd dashboard && npm install && cd ..

# Install Shared Design System
echo "🎨 Setting up Shared Design System..."
cd shared-design-system && npm install && cd ..

# Install API dependencies
echo "🌐 Setting up API Gateway..."
cd api && npm install && cd ..

# Install Frontend Web
echo "🌍 Setting up Frontend Web..."
cd frontend-web && npm install && cd ..

echo ""
echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
echo "Next steps:"
echo "  1. Copy .env.example to .env and configure"
echo "  2. Run 'docker-compose up -d' for services"
echo "  3. Run 'npm run dev' in each project"

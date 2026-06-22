#!/bin/bash
# HOXBOX - Docker Deployment

set -e

ENV=${1:-production}

echo "🐳 Deploying HOXBOX with Docker..."
echo "==================================="

# Build images
echo "📦 Building Docker images..."
docker-compose build

# Start services
echo "🚀 Starting services..."
docker-compose up -d

# Wait for services
echo "⏳ Waiting for services..."
sleep 10

# Check status
echo "📊 Service Status:"
docker-compose ps

echo ""
echo "✅ Deployment complete!"
echo ""
echo "Services:"
echo "  Backend:    http://localhost:3000"
echo "  API:        http://localhost:8080"
echo "  Dashboard:  http://localhost:5173"
echo "  Frontend:   http://localhost:3001"
echo "  Nginx:      http://localhost:80"

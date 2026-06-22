#!/bin/bash
# HOXBOX - Start All Development Servers

# Start Backend
echo "⚙️ Starting Backend..."
cd backend && npm run dev &
BACKEND_PID=$!

# Start API Gateway
echo "🌐 Starting API Gateway..."
cd ../api && npm run dev &
API_PID=$!

# Start Dashboard
echo "📊 Starting Dashboard..."
cd ../dashboard && npm run dev &
DASHBOARD_PID=$!

# Start Frontend Web
echo "🌍 Starting Frontend Web..."
cd ../frontend-web && npm run dev &
FRONTEND_PID=$!

echo ""
echo "🚀 All servers started!"
echo ""
echo "Services:"
echo "  Backend:    http://localhost:3000"
echo "  API:        http://localhost:8080"
echo "  Dashboard:  http://localhost:5173"
echo "  Frontend:   http://localhost:3001"
echo ""
echo "Press Ctrl+C to stop all servers"

# Wait for any process
trap "kill $BACKEND_PID $API_PID $DASHBOARD_PID $FRONTEND_PID 2>/dev/null" EXIT
wait

#!/bin/bash

# Resource Management System - Startup Script
# This script starts both the backend API and frontend

echo "=========================================="
echo "  Resource Management System Startup"
echo "=========================================="
echo ""

# Check if virtual environment exists
if [ -d ".venv" ]; then
    echo "✓ Virtual environment found"
    source .venv/bin/activate
else
    echo "⚠ No virtual environment found. Using system Python."
fi

# Start backend
echo ""
echo "=========================================="
echo "  Starting Backend API..."
echo "=========================================="
echo ""

# Check if port 8000 is already in use
if lsof -Pi :8000 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo "⚠ Port 8000 already in use. Stopping existing process..."
    kill $(lsof -ti:8000) 2>/dev/null
    sleep 2
fi

cd backend
python -m app.main > ../logs/backend.log 2>&1 &
BACKEND_PID=$!
cd ..

echo "Backend PID: $BACKEND_PID"
echo "Waiting for backend to start..."

# Wait for backend with polling
for i in {1..20}; do
    sleep 0.5
    curl -s http://localhost:8000/health > /dev/null 2>&1
    if [ $? -eq 0 ]; then
        echo "✅ Backend ready!"
        break
    fi
done

# Verify backend is running
curl -s http://localhost:8000/health > /dev/null 2>&1
if [ $? -ne 0 ]; then
    echo "❌ Failed to start backend. Check logs/backend.log"
    exit 1
fi

# Start frontend
echo ""
echo "=========================================="
echo "  Starting Frontend..."
echo "=========================================="
echo ""

cd resource-hub-main
npm run dev > ../logs/frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..

echo "Frontend PID: $FRONTEND_PID"
echo "Waiting for frontend to start..."

# Wait for frontend with polling
for i in {1..40}; do
    sleep 0.5
    # Try common ports vite might use
    for port in 5173 8080 8081 8082; do
        curl -s http://localhost:$port > /dev/null 2>&1
        if [ $? -eq 0 ]; then
            FRONTEND_PORT=$port
            break 2
        fi
    done
done

if [ -z "$FRONTEND_PORT" ]; then
    echo "⚠ Frontend might still be starting. Check logs/frontend.log"
    FRONTEND_PORT="5173 or 8080"
else
    echo "✅ Frontend ready on port $FRONTEND_PORT!"
fi

echo ""
echo "=========================================="
echo "  ✅ System Started Successfully!"
echo "=========================================="
echo ""
echo "Access Points:"
echo "  • Frontend:   http://localhost:$FRONTEND_PORT"
echo "  • Backend:    http://localhost:8000"
echo "  • API Docs:   http://localhost:8000/docs"
echo ""
echo "Process IDs:"
echo "  • Backend:  $BACKEND_PID"
echo "  • Frontend: $FRONTEND_PID"
echo ""
echo "To stop the system:"
echo "  kill $BACKEND_PID $FRONTEND_PID"
echo ""
echo "Or use: ./stop_resource_management.sh"
echo ""
echo "Logs:"
echo "  • Backend:  tail -f logs/backend.log"
echo "  • Frontend: tail -f logs/frontend.log"
echo ""
echo "=========================================="
echo ""

# Open browser if possible
if [ -n "$FRONTEND_PORT" ] && [ "$FRONTEND_PORT" != "5173 or 8080" ]; then
    echo "Opening browser..."
    sleep 1
    if command -v open &> /dev/null; then
        open http://localhost:$FRONTEND_PORT
    elif command -v xdg-open &> /dev/null; then
        xdg-open http://localhost:$FRONTEND_PORT
    fi
fi

echo "Press Ctrl+C to stop monitoring, or close this window."
echo ""
tail -f logs/frontend.log

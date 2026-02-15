#!/bin/bash

# Resource Management System - Startup Script
# This script starts both the backend API and frontend

echo "=========================================="
echo "  Resource Management System Startup"
echo "=========================================="
echo ""

# Create logs directory if it doesn't exist
mkdir -p logs

# Check if virtual environment is already activated
if [ -z "$VIRTUAL_ENV" ]; then
    # Not activated, try to activate it
    if [ -d "backend/.venv" ]; then
        echo "✓ Activating virtual environment..."
        source backend/.venv/bin/activate
    elif [ -d ".venv" ]; then
        echo "✓ Activating virtual environment..."
        source .venv/bin/activate
    else
        echo "⚠ No virtual environment found. Using system Python."
    fi
else
    echo "✓ Virtual environment already activated: $VIRTUAL_ENV"
fi

# Verify Python is available
if ! command -v python &> /dev/null; then
    echo "❌ Python is not installed or not in PATH"
    exit 1
fi

echo "Python version: $(python --version)"
echo ""

# Start backend
echo "=========================================="
echo "  Starting Backend API..."
echo "=========================================="
echo ""

# Use port 8001 to avoid conflicts with zombie processes on port 8000
BACKEND_PORT=8001

# Cleanup port 8001 if in use
echo "Cleaning up port ${BACKEND_PORT}..."
if lsof -Pi :${BACKEND_PORT} -sTCP:LISTEN -t >/dev/null 2>&1; then
    PIDS=$(lsof -ti:${BACKEND_PORT})
    if [ -n "$PIDS" ]; then
        echo "  Killing processes on port ${BACKEND_PORT}: $PIDS"
        echo $PIDS | xargs kill -9 2>/dev/null
        sleep 2
    fi
fi

echo "Port ${BACKEND_PORT} cleanup complete"
echo ""

cd backend

# Check if dependencies are installed
if ! python -c "import fastapi" 2>/dev/null; then
    echo "⚠ FastAPI not found. Installing dependencies..."
    pip install -r requirements.txt
fi

# Start backend in background using uvicorn directly on port 8001
echo "Starting backend process on port ${BACKEND_PORT}..."
uvicorn app.main:app --host 0.0.0.0 --port ${BACKEND_PORT} &
BACKEND_PID=$!
cd ..

echo "Backend PID: $BACKEND_PID"
echo "Waiting for backend to start..."
echo ""

# Wait for backend with improved polling and process checking
BACKEND_READY=false
BACKEND_TIMEOUT=0
MAX_TIMEOUT=30

while [ $BACKEND_TIMEOUT -lt $MAX_TIMEOUT ]; do
    sleep 1
    BACKEND_TIMEOUT=$((BACKEND_TIMEOUT + 1))

    # Check if process is still running
    if ! kill -0 $BACKEND_PID 2>/dev/null; then
        echo "❌ Backend process died (PID $BACKEND_PID)"
        echo ""
        echo "Recent backend logs:"
        echo "---"
        tail -50 logs/backend.log 2>/dev/null || echo "No logs found"
        echo "---"
        exit 1
    fi

    # Check if health endpoint responds on port 8001
    if curl -s http://localhost:${BACKEND_PORT}/health > /dev/null 2>&1; then
        echo "✅ Backend ready at http://localhost:${BACKEND_PORT}"
        BACKEND_READY=true
        sleep 1  # Extra safety delay
        break
    fi

    if [ $((BACKEND_TIMEOUT % 10)) -eq 0 ]; then
        echo "  Waiting... ($BACKEND_TIMEOUT/$MAX_TIMEOUT seconds)"
    fi
done

if [ "$BACKEND_READY" = false ]; then
    echo "❌ Backend failed to start after $MAX_TIMEOUT seconds"
    echo ""
    echo "Checking if port ${BACKEND_PORT} is still in use:"
    lsof -i :${BACKEND_PORT}
    echo ""
    echo "Recent backend logs:"
    echo "---"
    tail -50 logs/backend.log 2>/dev/null || echo "No logs found"
    echo "---"
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

# Start frontend
echo ""
echo "=========================================="
echo "  Starting Frontend..."
echo "=========================================="
echo ""

# Check if npm is available
if ! command -v npm &> /dev/null; then
    echo "❌ Node.js/npm is not installed"
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

cd resource-hub-main

# Check if node_modules exist and vite is installed
if [ ! -d "node_modules" ] || [ ! -f "node_modules/.bin/vite" ]; then
    echo "⚠ node_modules not found or incomplete. Installing dependencies..."
    npm install
    echo "✓ Dependencies installed"
fi

# Verify vite is available
if [ ! -f "node_modules/.bin/vite" ]; then
    echo "❌ Vite not found after installation. Please run 'npm install' manually in resource-hub-main/"
    cd ..
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

npm run dev &
FRONTEND_PID=$!
cd ..

echo "Frontend PID: $FRONTEND_PID"
echo "Waiting for frontend to start..."

# Wait for frontend with polling
FRONTEND_READY=false
FRONTEND_PORT=""
for i in {1..40}; do
    sleep 1
    for port in 5173 8080 8081 8082; do
        if curl -s http://localhost:$port > /dev/null 2>&1; then
            FRONTEND_PORT=$port
            FRONTEND_READY=true
            break 2
        fi
    done
    if [ $((i % 5)) -eq 0 ]; then
        echo "  Waiting... ($i/40)"
    fi
done

if [ "$FRONTEND_READY" = false ]; then
    echo "⚠ Frontend still starting, may be available shortly..."
    FRONTEND_PORT="5173"
else
    echo "✅ Frontend ready at http://localhost:$FRONTEND_PORT"
fi

echo ""
echo "=========================================="
echo "  ✅ System Started Successfully!"
echo "=========================================="
echo ""
echo "Access Points:"
echo "  • Frontend:   http://localhost:$FRONTEND_PORT"
echo "  • Backend:    http://localhost:${BACKEND_PORT}"
echo "  • API Docs:   http://localhost:${BACKEND_PORT}/docs"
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
if [ -n "$FRONTEND_PORT" ]; then
    echo "Opening browser in 2 seconds..."
    sleep 2
    if command -v open &> /dev/null; then
        open http://localhost:$FRONTEND_PORT
    elif command -v xdg-open &> /dev/null; then
        xdg-open http://localhost:$FRONTEND_PORT
    fi
fi

echo "System is running. Press Ctrl+C to stop all processes."
echo ""

# Keep script running and monitor processes
while true; do
    if ! kill -0 $BACKEND_PID 2>/dev/null; then
        echo "❌ Backend process died. Exiting..."
        kill $FRONTEND_PID 2>/dev/null
        exit 1
    fi
    if ! kill -0 $FRONTEND_PID 2>/dev/null; then
        echo "⚠ Frontend process died"
    fi
    sleep 5
done

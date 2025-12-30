#!/bin/bash

# Resource Management System - Stop Script

echo "=========================================="
echo "  Stopping Resource Management System"
echo "=========================================="
echo ""

# Stop backend
echo "Stopping backend (port 8000)..."
BACKEND_PIDS=$(lsof -ti:8000 2>/dev/null)
if [ -n "$BACKEND_PIDS" ]; then
    kill $BACKEND_PIDS
    sleep 1
    echo "✓ Backend stopped"
else
    echo "ℹ Backend not running"
fi

# Stop frontend (check multiple ports)
echo ""
echo "Stopping frontend..."
FRONTEND_STOPPED=0
for port in 5173 8080 8081 8082; do
    FRONTEND_PIDS=$(lsof -ti:$port 2>/dev/null)
    if [ -n "$FRONTEND_PIDS" ]; then
        kill $FRONTEND_PIDS
        echo "✓ Frontend stopped (was on port $port)"
        FRONTEND_STOPPED=1
        break
    fi
done

if [ $FRONTEND_STOPPED -eq 0 ]; then
    echo "ℹ Frontend not running"
fi

echo ""
echo "=========================================="
echo "  ✅ System Stopped"
echo "=========================================="
echo ""

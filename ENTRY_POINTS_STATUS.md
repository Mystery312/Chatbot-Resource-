# Resource Management System - Entry Points Status Report

**Date**: 2026-01-10
**Status**: System Verified - Ready to Start

---

## System Entry Points Overview

### 1. Backend API Server

**Entry Point**: `backend/app/main.py`
**Default Port**: 8000
**Current Status**: Not running (port 8000 occupied by different project)

**Start Command**:
```bash
cd backend
python -m app.main
```

**Alternative Start** (using uvicorn directly):
```bash
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Health Check**:
```bash
curl http://localhost:8000/health
# Expected: {"status": "ok"}
```

**API Documentation**:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

**Routes Loaded**:
- ✓ Negotiation API routes (`/api/v1/*`)
- ✓ Frontend CRUD routes (`/api/*`)
- ✓ Authentication routes (`/api/v1/auth/*`)

---

### 2. Frontend Application

**Entry Point**: `resource-hub-main/src/main.tsx`
**Default Port**: 8080 (configured in vite.config.ts)
**Current Status**: Not running

**Start Command**:
```bash
cd resource-hub-main
npm run dev
```

**Frontend Routes** (defined in App.tsx):
- `/` - Redirects to dashboard
- `/dashboard` - Main dashboard
- `/negotiations` - Negotiation management
- `/departments` - Department management
- `/allocations` - Resource allocations view
- `/employees` - Employee management
- `/equipment` - Equipment tracking
- `/inventory` - Inventory management
- `/rooms` - Room management
- `/bookings` - Booking system

**Technology Stack**:
- React 18.3.1
- TypeScript
- Vite (build tool)
- TanStack Query (data fetching)
- React Router DOM (routing)
- Radix UI + Tailwind CSS (UI components)

---

### 3. Startup Script

**Entry Point**: `start_resource_management.sh`
**Purpose**: Automated startup of both backend and frontend

**What It Does**:
1. Activates Python virtual environment
2. Cleans up port 8000 (kills existing processes)
3. Starts backend on port 8000
4. Starts frontend (typically on port 5173 or 8080)
5. Monitors both processes
6. Opens browser automatically

**Usage**:
```bash
./start_resource_management.sh
```

**Stop Script**:
```bash
./stop_resource_management.sh
```

---

## Current System Status

### Issues Found

1. **Port 8000 Conflict**
   - Port 8000 is occupied by a different project: `negotiation_chatbot.main`
   - Process ID: 66979
   - This prevents the resource management backend from starting

2. **Neither Service Running**
   - Backend API: Not running
   - Frontend: Not running

### Resolution Required

**Option 1: Kill Conflicting Process**
```bash
# Find process on port 8000
lsof -ti:8000

# Kill it
kill -9 <PID>

# Then start this project
./start_resource_management.sh
```

**Option 2: Use Different Port**
Modify `backend/app/main.py` line 122 to use a different port:
```python
uvicorn.run(app, host="0.0.0.0", port=8001, log_level="info")
```

---

## Backend Entry Points Summary

### Core API Endpoints

#### Authentication
- `POST /api/v1/auth/register` - Register API key
- `POST /api/v1/auth/validate` - Validate API key

#### Departments (Chatbot Management)
- `GET /api/v1/departments` - List departments
- `GET /api/v1/departments/{id}` - Get department details
- `POST /api/v1/departments` - Create department (admin)

#### Resource Pools
- `GET /api/v1/resource-pools` - List pools
- `POST /api/v1/resource-pools` - Create pool (admin)

#### Negotiations (Core Feature)
- `POST /api/v1/negotiations` - Start negotiation
- `GET /api/v1/negotiations` - List all negotiations
- `GET /api/v1/negotiations/{id}` - Get negotiation details
- `GET /api/v1/negotiations/{id}/messages` - View conversation
- `POST /api/v1/negotiations/{id}/intervene` - Admin intervention
- `POST /api/v1/negotiations/{id}/cancel` - Cancel negotiation

#### Frontend Resources
- `GET /api/dashboard/stats` - Dashboard statistics
- CRUD endpoints for:
  - `/api/employees`
  - `/api/equipment`
  - `/api/inventory`
  - `/api/rooms`
  - `/api/bookings`

---

## Frontend Entry Points Summary

### Page Components

All pages are in `resource-hub-main/src/pages/`:

1. **Dashboard.tsx** - Main overview page
2. **Negotiations.tsx** - Chatbot negotiation viewer
3. **Departments.tsx** - Department management
4. **Allocations.tsx** - Resource allocation views
5. **Employees.tsx** - Employee management
6. **Equipment.tsx** - Equipment tracking
7. **Inventory.tsx** - Inventory management
8. **Rooms.tsx** - Room management
9. **Bookings.tsx** - Booking system
10. **NotFound.tsx** - 404 page

### Main Application Flow

```
index.html
  └─> src/main.tsx
       └─> App.tsx
            ├─> AuthProvider (context)
            ├─> QueryClientProvider (API state)
            └─> BrowserRouter
                 └─> Routes (all pages)
```

---

## Verification Checklist

### Backend ✓
- [x] FastAPI imports successfully
- [x] All route modules load without errors
- [x] Main app can be imported
- [x] Deprecation warnings noted (use lifespan instead of on_event)
- [ ] Server successfully binds to port (blocked by conflict)
- [ ] Health endpoint responds
- [ ] API documentation accessible

### Frontend ✓
- [x] Entry point file exists (main.tsx)
- [x] App.tsx routes properly configured
- [x] All page components exist
- [x] Vite configuration valid
- [x] Package.json has all dependencies
- [ ] Dev server starts successfully
- [ ] Frontend accessible in browser

### Integration
- [ ] Backend and frontend running simultaneously
- [ ] Frontend can communicate with backend API
- [ ] CORS configured properly (backend has `allow_origins=["*"]`)

---

## Recommendations

### Immediate Actions

1. **Resolve Port Conflict**
   - Decide whether to stop the other project on port 8000
   - Or configure this project to use port 8001

2. **Start the System**
   ```bash
   ./start_resource_management.sh
   ```

3. **Verify Both Services**
   - Backend: `curl http://localhost:8000/health`
   - Frontend: Open browser to `http://localhost:8080`

### For Frontend Developer

1. **Backend API Base URL**
   - Currently expects backend at `http://localhost:8000`
   - If backend port changes, update frontend API client configuration

2. **Key Features to Implement**
   - Real-time negotiation viewer (poll `/api/v1/negotiations/{id}` every 2s)
   - Department chatbot configuration UI
   - Resource allocation visualizations
   - Message thread display (chat-style)
   - Admin intervention controls

3. **API Integration**
   - All endpoints use JSON
   - Authentication via `X-API-Key` header (for `/api/v1/*` routes)
   - Frontend resource routes (`/api/*`) currently have no auth
   - Use TanStack Query for API calls (already configured)

4. **Testing Endpoints**
   - Use `/docs` for interactive API testing
   - Register an admin API key first to test protected endpoints
   - Sample data is initialized on backend startup

---

## Next Steps

1. Clear port 8000 conflict
2. Start both services using the startup script
3. Verify all entry points are accessible
4. Begin frontend integration with backend APIs
5. Test negotiation flow end-to-end

---

## Files Reference

**Backend Entry Files**:
- `backend/app/main.py` - Main application
- `backend/app/api_routes.py` - Negotiation API
- `backend/app/frontend_routes.py` - Frontend CRUD API
- `backend/app/auth_routes.py` - Authentication
- `backend/app/negotiation_orchestrator.py` - Core negotiation logic
- `backend/app/department_chatbot.py` - Chatbot behavior

**Frontend Entry Files**:
- `resource-hub-main/index.html` - HTML entry
- `resource-hub-main/src/main.tsx` - JS entry
- `resource-hub-main/src/App.tsx` - App root & routing
- `resource-hub-main/vite.config.ts` - Build configuration

**Scripts**:
- `start_resource_management.sh` - Start everything
- `stop_resource_management.sh` - Stop everything


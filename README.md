# Resource Management System

AI-powered multi-department resource allocation system with automated negotiation agents.

## Features

- **Department Management**: Full CRUD operations for departments
- **AI Negotiation Agents**: Each department has an intelligent agent
- **Multi-Agent Orchestration**: Automated negotiation between departments
- **Resource Types**: Budget, personnel, equipment, time
- **Consensus Detection**: Automatic agreement identification
- **Modern UI**: Responsive React interface with real-time updates

## Quick Start

```bash
./start_resource_management.sh
```

This will start both backend and frontend automatically.

## Installation

### Prerequisites
- Python 3.13+
- Node.js 18+
- npm

### Install Dependencies

**Backend:**
```bash
cd backend
pip install -r requirements.txt
```

**Frontend:**
```bash
cd resource-hub-main
npm install
```

## Usage

### Automated Startup (Recommended)
```bash
./start_resource_management.sh
```

Access:
- Frontend: http://localhost:5173 or http://localhost:8080
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs

### Manual Startup

**Terminal 1 - Backend:**
```bash
cd backend
python -m app.main
```

**Terminal 2 - Frontend:**
```bash
cd resource-hub-main
npm run dev
```

### Stop
```bash
./stop_resource_management.sh
```

## API Endpoints

### Departments
- `GET /api/departments` - List all departments
- `POST /api/departments` - Create department
- `GET /api/departments/{id}` - Get department
- `PUT /api/departments/{id}` - Update department
- `DELETE /api/departments/{id}` - Delete department

### Negotiation
- `POST /api/start-negotiation` - Start new negotiation
- `GET /api/negotiation/{id}/status` - Get status
- `GET /api/negotiation/{id}/messages` - Get messages

### Auth
- `POST /auth/login` - Login
- `POST /auth/register` - Register

## Project Structure

```
.
├── backend/                 # FastAPI backend
│   └── app/
│       ├── main.py         # Entry point
│       ├── models.py       # Data models
│       ├── api_routes.py   # Negotiation API
│       └── frontend_routes.py  # CRUD API
├── resource-hub-main/       # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   └── services/       # API clients
│   └── package.json
├── start_resource_management.sh
└── stop_resource_management.sh
```

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Radix UI
- **Backend**: FastAPI, Python 3.13
- **Auth**: JWT, bcrypt
- **API**: RESTful, OpenAPI/Swagger

## Troubleshooting

### Backend won't start
```bash
lsof -i :8000
kill <PID>
./start_resource_management.sh
```

### Frontend won't start
```bash
# Check the terminal output for the actual port
# Vite may use 5173, 8080, 8081, or 8082
```

### CORS errors
Check `backend/app/main.py` CORS settings include your frontend URL.

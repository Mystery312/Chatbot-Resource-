# Quick Start Guide

## The Issue Has Been Fixed!

✅ Backend now runs on **port 8001** (avoiding zombie process on port 8000)

## Start the System

```bash
./start_resource_management.sh
```

## Verify It's Running

```bash
# Test backend
curl http://localhost:8001/health

# Should return: {"status":"ok"}
```

## Access Points

- **Backend API**: http://localhost:8001
- **API Docs**: http://localhost:8001/docs
- **Frontend**: http://localhost:8080 (after startup)

## One Thing You Need to Update

In your frontend code, change the API base URL:

**From**: `http://localhost:8000`  
**To**: `http://localhost:8001`

Search for it:
```bash
cd resource-hub-main
grep -r "localhost:8000" src/
```

Then update any matches from `8000` to `8001`.

## That's It!

Everything else is ready to go. The startup script will:
1. Clean port 8001
2. Start backend on 8001
3. Start frontend
4. Open your browser

## Documentation

- **Backend Features**: See `backend.md`
- **Entry Points**: See `ENTRY_POINTS_STATUS.md`
- **Full Solution**: See `SOLUTION_SUMMARY.md`
- **Port Change Details**: See `PORT_CHANGE_NOTICE.md`

## Quick Tests

```bash
# Health check
curl http://localhost:8001/health

# Dashboard stats
curl http://localhost:8001/api/dashboard/stats

# Employees list
curl http://localhost:8001/api/employees

# Interactive API docs
open http://localhost:8001/docs
```

## Need Help?

All documentation files are in the project root directory. They contain comprehensive information about:
- Backend API features and endpoints
- Frontend integration guide
- Troubleshooting steps
- Example workflows

# Important: Backend Port Changed to 8001

## Why the Change?

Port 8000 had a zombie process (`negotiation_chatbot.main`) that couldn't be killed. To work around this, the backend now runs on **port 8001**.

## What Changed

### Backend
- **Old Port**: 8000
- **New Port**: 8001
- **Health Check**: `http://localhost:8001/health`
- **API Docs**: `http://localhost:8001/docs`

### Startup Script
The `start_resource_management.sh` script has been updated to:
1. Use port 8001 instead of 8000
2. Clean up port 8001 before starting
3. Use `uvicorn` directly instead of `python -m app.main`

## What You Need to Do

### Frontend Configuration

Update your frontend API base URL from:
```javascript
const API_BASE_URL = "http://localhost:8000"
```

To:
```javascript
const API_BASE_URL = "http://localhost:8001"
```

Look for this configuration in:
- `resource-hub-main/src/lib/api.ts` (or similar API client file)
- `resource-hub-main/src/config.ts` (if you have a config file)
- Or wherever you've defined the backend URL

### Testing

After updating the frontend configuration:

1. Start the system:
```bash
./start_resource_management.sh
```

2. Verify backend is running:
```bash
curl http://localhost:8001/health
# Should return: {"status":"ok"}
```

3. Test an API endpoint:
```bash
curl http://localhost:8001/api/dashboard/stats
# Should return dashboard statistics
```

4. Open frontend in browser (typically `http://localhost:8080`)

## Current Status

✅ Backend is **already running** on port 8001
- PID: Check with `lsof -ti:8001`
- Health: `http://localhost:8001/health` ✓
- API Docs: `http://localhost:8001/docs` ✓

You can now safely run the startup script!

## Alternative: Reboot to Clear Port 8000

If you want to use port 8000, the only reliable way to clear the zombie process is to:
1. Save your work
2. Reboot your Mac
3. After reboot, the zombie process will be gone
4. Revert the port changes if desired

However, using port 8001 works perfectly fine and is recommended.

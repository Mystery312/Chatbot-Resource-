import logging
import sys
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse
from pathlib import Path

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.StreamHandler(sys.stdout),
        logging.FileHandler('backend.log')
    ]
)
logger = logging.getLogger(__name__)

# Define lifespan context manager
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    logger.info("=" * 50)
    logger.info("🚀 Resource Management System Starting...")
    logger.info("=" * 50)
    yield
    # Shutdown
    logger.info("=" * 50)
    logger.info("🛑 Resource Management System Shutting Down...")
    logger.info("=" * 50)

app = FastAPI(
    title="Resource Management System API",
    description="Multi-department resource allocation through AI negotiation",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check endpoint - MUST be before router includes
@app.get("/health")
async def health_check():
    return {"status": "ok"}

# Load routers with error handling
try:
    from app.api_routes import router
    app.include_router(router)
    logger.info("✓ Negotiation API routes loaded")
except ImportError as e:
    logger.warning(f"⚠ Could not import api_routes: {e}")
except Exception as e:
    logger.warning(f"⚠ Could not load negotiation routes: {e}")

try:
    from app.frontend_routes import router as frontend_router
    app.include_router(frontend_router)
    logger.info("✓ Frontend CRUD routes loaded")
except ImportError as e:
    logger.warning(f"⚠ Could not import frontend_routes: {e}")
except Exception as e:
    logger.warning(f"⚠ Could not load frontend routes: {e}")

try:
    from app.auth_routes import router as auth_router
    app.include_router(auth_router)
    logger.info("✓ Authentication routes loaded")
except ImportError as e:
    logger.warning(f"⚠ Could not import auth_routes: {e}")
except Exception as e:
    logger.warning(f"⚠ Could not load auth routes: {e}")

BASE_DIR = Path(__file__).parent.parent

@app.get("/", response_class=HTMLResponse)
async def root():
    demo_file = BASE_DIR / "demo.html"
    if demo_file.exists():
        with open(demo_file, "r", encoding="utf-8") as f:
            return f.read()
    return """
    <!DOCTYPE html>
    <html>
    <head>
        <title>Resource Management System</title>
        <style>
            body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; }
            h1 { color: #667eea; }
            .link { display: inline-block; margin: 10px; padding: 10px 20px; background: #667eea; color: white; text-decoration: none; border-radius: 5px; }
            .link:hover { background: #5568d3; }
        </style>
    </head>
    <body>
        <h1>🤖 Resource Management System</h1>
        <p>Welcome to the Resource Management System API</p>
        <a href="/demo" class="link">🎯 Live Demo</a>
        <a href="/docs" class="link">📖 API Documentation</a>
        <a href="/health" class="link">❤️ Health Check</a>
    </body>
    </html>
    """

@app.get("/demo", response_class=HTMLResponse)
async def demo():
    demo_file = BASE_DIR / "demo.html"
    if demo_file.exists():
        with open(demo_file, "r", encoding="utf-8") as f:
            return f.read()
    return "<h1>Demo file not found</h1><p>Please ensure demo.html exists in the project root.</p>"

if __name__ == "__main__":
    import uvicorn
    logger.info("Starting uvicorn server on 0.0.0.0:8000")
    try:
        uvicorn.run(app, host="0.0.0.0", port=8000, log_level="info")
    except Exception as e:
        logger.error(f"❌ Failed to start server: {e}", exc_info=True)
        sys.exit(1)

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import logging

from app.core.config import settings
from app.api.api import api_router
from app.core.logging import logger

# Initialize FastAPI App
app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Sleek full-stack AI career assistant backend supporting placements.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Set CORS origins
origins = [
    "*", # Allow all for development flexibility
    "http://localhost",
    "http://localhost:5173",
    "http://localhost:3000",
    "http://127.0.0.1",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:3000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Custom Error Handling Middleware
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled error on {request.url.path}: {str(exc)}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={"success": False, "detail": "Internal Server Error. Team Skillora is looking into it!"}
    )

# Health Check Route
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "app": settings.PROJECT_NAME,
        "api_v1_router": settings.API_V1_STR,
        "gemini_api_key_configured": bool(settings.GEMINI_API_KEY)
    }

# Attach routers
app.include_router(api_router, prefix=settings.API_V1_STR)

if __name__ == "__main__":
    import uvicorn
    logger.info("Launching Skillora AI Backend via Uvicorn...")
    uvicorn.run("main:app", host=settings.HOST, port=settings.PORT, reload=True)

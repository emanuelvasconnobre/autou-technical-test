from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from infrastructure.config.settings import settings

def bootstrap_middleware(app: FastAPI):
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[settings.CORS_URLS],
        allow_credentials=True,
        allow_methods=["OPTIONS", "GET", "POST"],
        allow_headers=["*"],
    )

from infrastructure.config.settings import settings

from fastapi import Request
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware

API_KEY = settings.API_KEY
API_KEY_HEADER = "X-api-key"


class APIKeyMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        api_key = request.headers.get(API_KEY_HEADER)

        if not api_key or api_key != API_KEY:
            return JSONResponse(
                status_code=401,
                content={"detail": "Chave de API inválida ou ausente."},
            )

        return await call_next(request)

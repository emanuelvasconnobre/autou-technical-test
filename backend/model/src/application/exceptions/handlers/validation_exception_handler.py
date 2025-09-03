from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from fastapi import Request

import logging

logger = logging.getLogger(__name__)


async def validation_exception_handler(request: Request, exc: RequestValidationError):
    logger.error(exc)

    errors = [
        {"field": ".".join(str(loc) for loc in err["loc"]), "msg": err["msg"]}
        for err in exc.errors()
    ]

    return JSONResponse(
        status_code=400,
        content={
            "error": True,
            "status_code": 400,
            "detail": errors,
            "path": str(request.url),
        },
    )

from fastapi import FastAPI, HTTPException
from fastapi.exceptions import RequestValidationError

from application.exceptions.handlers.exception_handler import exception_handler
from application.exceptions.handlers.http_exception_handler import (
    http_exception_handler,
)
from application.exceptions.handlers.validation_exception_handler import (
    validation_exception_handler,
)


def bootstrap_exception_handler(app: FastAPI):
    app.add_exception_handler(RequestValidationError, validation_exception_handler)
    app.add_exception_handler(HTTPException, http_exception_handler)
    app.add_exception_handler(Exception, exception_handler)

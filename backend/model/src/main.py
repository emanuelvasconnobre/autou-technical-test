from fastapi import FastAPI
import logging

from infrastructure.bootstrap.controller_bootstrap import bootstrap_controllers
from infrastructure.bootstrap.exception_handler_bootstrap import bootstrap_exception_handler
from infrastructure.bootstrap.middleware_bootstrap import bootstrap_middleware
from infrastructure.config.settings import settings

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title=settings.APP_NAME, version=settings.APP_VERSION)

bootstrap_controllers(app)
bootstrap_exception_handler(app)
bootstrap_middleware(app)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host=settings.HOST, port=settings.PORT)
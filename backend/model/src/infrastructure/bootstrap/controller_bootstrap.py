import importlib
import pkgutil
from fastapi import FastAPI

def bootstrap_controllers(app: FastAPI):
    package_name = "infrastructure.controllers"

    package = importlib.import_module(package_name)

    for _, module_name, _ in pkgutil.iter_modules(package.__path__):
        module = importlib.import_module(f"{package_name}.{module_name}")
        if hasattr(module, "router"):
            app.include_router(module.router)

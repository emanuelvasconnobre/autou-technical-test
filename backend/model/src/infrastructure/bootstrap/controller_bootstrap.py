import importlib
import pkgutil
from fastapi import FastAPI

def bootstrap_controllers(app: FastAPI):
    package_name = "infrastructure.controllers"

    package = importlib.import_module(package_name)

    for _, module_name, _ in pkgutil.iter_modules(package.__path__):
        module = importlib.import_module(f"{package_name}.{module_name}")
        if hasattr(module, "sub_app") and hasattr(module, "BASE_PATH"):
            app.mount(module.BASE_PATH, module.sub_app)

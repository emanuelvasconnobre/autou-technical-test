from fastapi import FastAPI

sub_app = FastAPI()
BASE_PATH = "/health"


@sub_app.get("/")
async def health_check():
    return {"status": "healthy", "service": "file_processor_api"}

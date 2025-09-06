from application.dto.classification_response_dto import ClassificationResponse
from application.dto.email_data_dto import EmailData
from application.services.classification_service import (
    classify_email_service,
    process_email_file_service,
)

from application.middleware.app_key_middleware import APIKeyMiddleware
from fastapi import FastAPI, UploadFile
import logging

sub_app = FastAPI()
sub_app.add_middleware(APIKeyMiddleware)
BASE_PATH="/classify"

logger = logging.getLogger(__name__)

@sub_app.post("/text", response_model=ClassificationResponse)
async def classify_email(email_data: EmailData):
    response = await classify_email_service(email_data)

    return response


@sub_app.post("/file", response_model=ClassificationResponse)
async def classify_email(file: UploadFile):
    email_data = await process_email_file_service(file)

    response = await classify_email_service(email_data)

    return response

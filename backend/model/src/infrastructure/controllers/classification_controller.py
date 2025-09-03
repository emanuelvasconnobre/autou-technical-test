from application.dto.classification_response_dto import ClassificationResponse
from application.dto.email_data_dto import EmailData
from application.services.classification_service import classify_email_service, process_email_file_service

from fastapi import APIRouter, HTTPException, UploadFile
import logging

router = APIRouter()
logger = logging.getLogger(__name__)


@router.post("/classify/text", response_model=ClassificationResponse)
async def classify_email(email_data: EmailData):
    try:
        response = await classify_email_service(email_data)

        return response

    except Exception as e:
        logger.error(f"Erro na classificação: {e}")
        raise HTTPException(status_code=500, detail="Erro interno do servidor")
    

@router.post("/classify/file", response_model=ClassificationResponse)
async def classify_email(file: UploadFile):
    try:
        email_data = await process_email_file_service(file)

        response = await classify_email_service(email_data)

        return response

    except Exception as e:
        logger.error(f"Erro no processamento do arquivo: {e}")
        raise HTTPException(status_code=500, detail="Erro interno do servidor")

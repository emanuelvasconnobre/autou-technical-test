from application.dto.classification_response_dto import ClassificationResponse
from application.dto.generate_suggestions_response_dto import (
    GenerateSuggestionsResponse,
)
from application.dto.email_data_dto import EmailData
from domain.use_cases.classify_email import ClassifyEmailUseCase
from domain.use_cases.generate_suggestions import GenerateSuggestionsUseCase

# from infrastructure.AI.openai_classification_repository_impl import OpenAIClassificationRepositoryImpl
from infrastructure.AI.gemini_classification_repository_impl import (
    GeminiClassificationRepositoryImpl,
)

from fastapi import APIRouter, HTTPException
import logging
from math import ceil

router = APIRouter()
logger = logging.getLogger(__name__)
# classification_repository = OpenAIClassificationRepositoryImpl()
classification_repository = GeminiClassificationRepositoryImpl()
classify_email_use_case = ClassifyEmailUseCase(classification_repository)
generate_suggestions_use_case = GenerateSuggestionsUseCase(classification_repository)


@router.post("/classify", response_model=ClassificationResponse)
async def classify_email(email_data: EmailData):
    try:
        if not email_data.text.strip():
            raise HTTPException(
                status_code=400, detail="Texto do email não pode estar vazio"
            )

        email_classification_response = classify_email_use_case.execute(email_data)
        suggestions_generation_response = generate_suggestions_use_case.execute(
            email_data
        )

        confidence_sum = sum(
            suggestion.confidence for suggestion in suggestions_generation_response
        )
        confidence_ratio = round(confidence_sum / len(suggestions_generation_response))

        suggestion_obj = GenerateSuggestionsResponse(
            confidence_ratio=confidence_ratio, content=suggestions_generation_response
        )
        return ClassificationResponse(
            reasoning=email_classification_response.reasoning,
            category=email_classification_response.category,
            confidence=email_classification_response.confidence,
            is_productive=email_classification_response.is_productive,
            suggestion=suggestion_obj,
        )

    except Exception as e:
        logger.error(f"Erro na classificação: {e}")
        raise HTTPException(status_code=500, detail="Erro interno do servidor")

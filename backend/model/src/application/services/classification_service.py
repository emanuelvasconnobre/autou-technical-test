from application.dto.classification_response_dto import ClassificationResponse
from application.dto.generate_suggestions_response_dto import (
    GenerateSuggestionsResponse,
)
from application.dto.email_data_dto import EmailData

from domain.use_cases.classify_email import ClassifyEmailUseCase
from domain.use_cases.generate_suggestions import GenerateSuggestionsUseCase
from domain.use_cases.process_email_file import ProcessEmailFileUseCase

from infrastructure.file_readers.pdf_reader_repository_impl import (
    PDFReaderRepositoryImpl,
)
from infrastructure.file_readers.txt_reader_repository_impl import (
    TXTReaderRepositoryImpl,
)

# from infrastructure.AI.openai_classification_repository_impl import OpenAIClassificationRepositoryImpl
from infrastructure.AI.gemini_classification_repository_impl import (
    GeminiClassificationRepositoryImpl,
)
from infrastructure.config.settings import settings

from fastapi import UploadFile
import logging

logger = logging.getLogger(__name__)
# classification_repository = OpenAIClassificationRepositoryImpl()
classification_repository = GeminiClassificationRepositoryImpl()
classify_email_use_case = ClassifyEmailUseCase(classification_repository)
generate_suggestions_use_case = GenerateSuggestionsUseCase(classification_repository)
txt_file_reader_repository = TXTReaderRepositoryImpl()
pdf_file_reader_repository = PDFReaderRepositoryImpl()


async def classify_email_service(email_data: EmailData) -> ClassificationResponse:
    email_classification_response = classify_email_use_case.execute(email_data)
    suggestions_generation_response = generate_suggestions_use_case.execute(email_data)

    confidence_sum = sum(
        suggestion.confidence for suggestion in suggestions_generation_response
    )
    confidence_ratio = round(confidence_sum / len(suggestions_generation_response), 1)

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


async def process_email_file_service(file: UploadFile) -> EmailData:
    if file.filename.endswith(".pdf"):
        reader = PDFReaderRepositoryImpl()
    elif file.filename.endswith(".txt"):
        reader = TXTReaderRepositoryImpl()
    else:
        raise ValueError("Formato não suportado")

    file_bytes = await file.read()

    if len(file_bytes) > settings.MAX_FILE_SIZE_BYTES:
        raise ValueError(
            f"Arquivo maior que {settings.MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB."
        )

    use_case = ProcessEmailFileUseCase(reader)
    email = use_case.execute(file_bytes)

    return EmailData(
        subject=email.subject, text=email.text, word_count=email.word_count
    )

from domain.repositories.classification_repository import ClassificationRepository
from domain.entities.classification import Classification
from domain.entities.suggestion import Suggestion
from domain.entities.email import Email
from infrastructure.config.settings import settings

from fastapi import HTTPException
from typing import List
import logging
import json
from openai import OpenAI
from string import Template

logger = logging.getLogger(__name__)
client = OpenAI(
    api_key=settings.OPENAI_API_KEY
)

class OpenAIClassificationRepositoryImpl(ClassificationRepository):
    def classify(self, email_data: Email) -> Classification:
        try:
            template = Template(settings.OPENAI_CLASSIFICATION_PROMPT)
            prompt = template.safe_substitute(
                subject=email_data.subject,
                text=email_data.text[:2000], 
                word_count=email_data.word_count
            )

            response = client.completions.create(
                model="gpt-3.5-turbo",
                prompt=[
                    {"role": "system", "content": settings.OPENAI_SYSTEM_ROLE_TEXT},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=settings.OPENAI_CLASSIFY_EMAIL_MAX_TOKEN,
                temperature=settings.OPENAI_CLASSIFY_TEMPERATURE
            )

            result_text = response.choices[0].text.strip()

            try:
                result = json.loads(result_text)
                return Classification(**result)
            except json.JSONDecodeError:
                logger.warning("Erro no parse do JSON da OpenAI")
                return Classification(
                    is_productive=False,
                    confidence=0.5,
                    category="irrelevante",
                    reasoning="Erro na análise automática"
                )

        except Exception as e:
            logger.error(f"Erro na classificação OpenAI: {e}")
            raise HTTPException(status_code=500, detail="Ocorreu um erro")

    def generate_suggestions(self, email_data: Email) -> List[Suggestion]:
        pass

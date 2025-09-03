from domain.repositories.classification_repository import ClassificationRepository
from domain.entities.classification import Classification
from domain.entities.suggestion import Suggestion
from domain.entities.email import Email
from infrastructure.config.settings import settings

from fastapi import HTTPException
from typing import List
import logging
import json
import google.generativeai as genai
from string import Template

logger = logging.getLogger(__name__)

genai.configure(api_key=settings.GEMINI_API_KEY)
model = genai.GenerativeModel("gemini-1.5-flash")

class GeminiClassificationRepositoryImpl(ClassificationRepository):
    def classify(self, email_data: Email) -> Classification:
        try:
            template = Template(settings.CLASSIFICATION_PROMPT)
            prompt = template.safe_substitute(
                subject=email_data.subject,
                text=email_data.text[:2000], 
                word_count=email_data.word_count
            )

            response = model.generate_content(prompt)

            result_text = response.text.split("```json")[1].split("```")[0].strip()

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
        try:
            template = Template(settings.SUGGESTION_GENERATION_PROMPT)
            prompt = template.safe_substitute(
                email_text=email_data.text,
            )

            response = model.generate_content(prompt)

            print(response.text)
            result_text = response.text.split("```json")[1].split("```")[0].strip()

            try:
                result = json.loads(result_text)
                suggestionMap = map(lambda suggestion: Suggestion(**suggestion), result)

                return list(suggestionMap)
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

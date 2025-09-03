from application.dto.generate_suggestions_response_dto import GenerateSuggestionsResponse

from pydantic import BaseModel
from typing import Optional

class ClassificationResponse(BaseModel):
    is_productive: bool
    confidence: float
    category: str
    reasoning: Optional[str] = None
    suggestion: GenerateSuggestionsResponse
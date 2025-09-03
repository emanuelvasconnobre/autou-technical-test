from domain.entities.suggestion import Suggestion

from pydantic import BaseModel
from typing import List

class GenerateSuggestionsResponse(BaseModel):
    confidence_ratio: float
    content: List[Suggestion]
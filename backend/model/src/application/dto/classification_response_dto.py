from pydantic import BaseModel
from typing import Optional

class ClassificationResponse(BaseModel):
    is_productive: bool
    confidence: float
    category: str
    reasoning: Optional[str] = None
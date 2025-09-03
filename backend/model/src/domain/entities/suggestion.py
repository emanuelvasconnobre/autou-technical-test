from dataclasses import dataclass
from typing import Optional

@dataclass
class Suggestion:
    text: str
    confidence: float
    reasoning: Optional[str] = None
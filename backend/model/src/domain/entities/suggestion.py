from dataclasses import dataclass
from typing import Optional

@dataclass
class Suggestion:
    text: str
    title: str
    confidence: float
    reasoning: Optional[str] = None
from dataclasses import dataclass
from typing import Optional

@dataclass
class Classification:
    is_productive: bool
    confidence: float
    category: str
    reasoning: Optional[str] = None
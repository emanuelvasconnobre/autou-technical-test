from dataclasses import dataclass
from typing import Optional

@dataclass
class Email:
    text: str
    subject: Optional[str]
    word_count: int
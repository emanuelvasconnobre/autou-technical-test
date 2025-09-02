from dataclasses import dataclass

@dataclass
class Email:
    text: str
    subject: str
    word_count: int
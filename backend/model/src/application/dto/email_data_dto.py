from pydantic import BaseModel, field_validator, Field
from typing import Optional


class EmailData(BaseModel):
    text: str = Field(..., description="Texto do email")
    subject: Optional[str] = ""
    word_count: int

    @field_validator("text")
    @classmethod
    def text_cannot_be_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Texto do email não pode estar vazio")
        return v

from pydantic import BaseModel, EmailStr
from typing import Optional

class EmailData(BaseModel):
    text: str
    subject: str
    word_count: int
    sender_domain: Optional[str] = None
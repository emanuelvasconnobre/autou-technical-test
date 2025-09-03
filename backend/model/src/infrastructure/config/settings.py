import os
from dotenv import load_dotenv
from pathlib import Path
from typing import List

load_dotenv()


def get_file_content(path: str) -> str:
    try:
        file_path = Path(__file__).parent / path
        return file_path.read_text(encoding="utf-8")
    except FileNotFoundError:
        raise FileNotFoundError(f"Arquivo não encontrado: {path}")
    except Exception as e:
        raise RuntimeError(f"Erro ao ler o arquivo {path}: {e}")


class Settings:
    PORT: int = int(os.getenv("PORT", 8000))
    HOST: str = os.getenv("HOST", "127.0.0.1")
    APP_NAME: str = os.getenv("APP_NAME", "DefaultApp")
    APP_ENV: str = os.getenv("APP_ENV", "development")
    APP_VERSION: str = os.getenv("APP_VERSION", "1.0.0")
    API_KEY: str = os.getenv("API_KEY", "strongkey")
    CORS_URLS: List[str] = os.getenv("CORS_URLS", "*").split(",")
    MAX_FILE_SIZE_BYTES: int = int(
        os.getenv("MAX_FILE_SIZE_BYTES", 2 * 1024 * 1024)
    )  # 5 MB
    CLASSIFICATION_PROMPT: str = get_file_content("classification_prompt.txt")
    SUGGESTION_GENERATION_PROMPT: str = get_file_content(
        "suggestion_generation_prompt.txt"
    )
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    OPENAI_SYSTEM_ROLE_TEXT: str = os.getenv(
        "OPENAI_SYSTEM_ROLE_TEXT", "Você é um classificador de emails corporativos."
    )
    OPENAI_CLASSIFY_EMAIL_MAX_TOKEN: str = int(
        os.getenv("OPENAI_CLASSIFY_EMAIL_MAX_TOKEN", 150)
    )
    OPENAI_CLASSIFY_TEMPERATURE: str = float(
        os.getenv("OPENAI_CLASSIFY_TEMPERATURE", 0.1)
    )
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")


settings = Settings()

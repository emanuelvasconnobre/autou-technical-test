from ..repositories.classification_repository import ClassificationRepository
from ..entities.email import Email
from ..entities.suggestion import Suggestion

from typing import List

class GenerateSuggestionsUseCase:
    def __init__(self, repository: ClassificationRepository):
        self.repository = repository

    def execute(self, email: Email) -> List[Suggestion]:
        response = self.repository.generate_suggestions(email)

        return response
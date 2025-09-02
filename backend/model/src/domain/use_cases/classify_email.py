from ..repositories.classification_repository import ClassificationRepository
from ..entities.email import Email
from ..entities.classification import Classification

class ClassifyEmailUseCase:
    def __init__(self, repository: ClassificationRepository):
        self.repository = repository

    def execute(self, email: Email) -> Classification:
        response = self.repository.classify(email)

        return response